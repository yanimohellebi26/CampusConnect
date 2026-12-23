/** Gemini par Vertex AI, à travers son point d'accès compatible OpenAI. La clé reste dans la fonction. */

export interface ToolCall {
  id: string;
  type: 'function';
  function: { name: string; arguments: string };
}

export type ChatMessage =
  | { role: 'system' | 'user'; content: string }
  | { role: 'assistant'; content: string | null; tool_calls?: ToolCall[] }
  | { role: 'tool'; tool_call_id: string; content: string };

export interface ToolDefinition {
  type: 'function';
  function: { name: string; description: string; parameters: object };
}

/** Un tour de modèle : la conversation entre, les appels d'outils sortent. */
export type Model = (messages: ChatMessage[], tools: ToolDefinition[], signal: AbortSignal) => Promise<ToolCall[]>;

const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const MAX_TOKENS = 500;

/** Renvoie null sans clé : l'appelant passe alors à la recherche par mots. */
export function geminiModel(env: Record<string, string | undefined> = process.env): Model | null {
  const key = env.VERTEX_API_KEY?.trim();
  const project = env.VERTEX_PROJECT?.trim();
  if (!key || !project) return null;
  const location = env.VERTEX_LOCATION?.trim() || 'global';
  const host = location === 'global' ? 'aiplatform.googleapis.com' : `${location}-aiplatform.googleapis.com`;
  const name = env.ASSISTANT_MODEL?.trim() || DEFAULT_MODEL;

  return async (messages, tools, signal) => {
    const response = await fetch(
      `https://${host}/v1/projects/${project}/locations/${location}/endpoints/openapi/chat/completions`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          model: `google/${name}`,
          messages,
          tools,
          tool_choice: 'required',
          temperature: 0,
          max_tokens: MAX_TOKENS,
          // Sans cela, la réflexion consomme max_tokens et la réponse est coupée.
          reasoning_effort: name.includes('lite') ? 'none' : 'minimal',
        }),
        signal,
      },
    );
    if (!response.ok) throw new Error(`Gemini ${response.status} : ${(await response.text()).slice(0, 300)}`);
    const data = (await response.json()) as { choices?: Array<{ message?: { tool_calls?: ToolCall[] } }> };
    return data.choices?.[0]?.message?.tool_calls ?? [];
  };
}
