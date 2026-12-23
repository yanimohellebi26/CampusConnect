import { answerByWords, MAX_QUESTION, type Turn } from '../src/campus/assistant';
import { buildCatalog } from '../src/campus/catalog';
import { runAssistant } from './assistant';
import type { Model } from './gemini';
import { CallLimiter } from './limits';

const DEADLINE_MS = 20_000;
const MAX_BODY = 4_000;

const json = (status: number, body: object, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });

function readBody(raw: string): { question: string; history: Turn[] } | null {
  try {
    const body = JSON.parse(raw) as { question?: unknown; history?: unknown };
    if (typeof body.question !== 'string') return null;
    const question = body.question.trim();
    if (!question || question.length > MAX_QUESTION) return null;
    const history = (Array.isArray(body.history) ? (body.history as Array<Partial<Turn> | null>) : [])
      .slice(-3)
      .filter((turn): turn is Turn => typeof turn?.question === 'string' && typeof turn.answer === 'string')
      .map((turn) => ({ question: turn.question.slice(0, MAX_QUESTION), answer: turn.answer.slice(0, 400) }));
    return { question, history };
  } catch {
    return null;
  }
}

export function createAssistantHandler({
  model,
  limiter = new CallLimiter(20, 300),
  deadline = DEADLINE_MS,
}: {
  model: Model | null;
  limiter?: CallLimiter;
  deadline?: number;
}) {
  return async (request: Request): Promise<Response> => {
    if (request.method !== 'POST') return json(405, { message: 'Méthode non permise.' }, { Allow: 'POST' });
    const raw = await request.text();
    const body = raw.length <= MAX_BODY ? readBody(raw) : null;
    if (!body) return json(400, { message: `Écrivez une demande de ${MAX_QUESTION} caractères au plus.` });

    const catalog = buildCatalog();
    if (!model) return json(200, answerByWords(body.question, catalog));

    // Sur Vercel, x-real-ip est posé par la plateforme : le visiteur ne peut pas le choisir.
    const refusal = limiter.hit(request.headers.get('x-real-ip') ?? 'inconnue');
    if (refusal) return json(429, { message: refusal.message }, { 'Retry-After': String(refusal.retryAfter) });

    try {
      const signal = AbortSignal.timeout(deadline);
      return json(200, await runAssistant(model, catalog, body.question, body.history, signal));
    } catch (error) {
      console.error('Assistant :', error instanceof Error ? error.message : error);
      return json(200, answerByWords(body.question, catalog));
    }
  };
}
