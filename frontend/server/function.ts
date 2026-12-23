/** POST /api/assistant : construit en un seul fichier (npm run build) et servi par api/assistant.mjs. */
import { geminiModel } from './gemini';
import { createAssistantHandler } from './handler';

export const POST = createAssistantHandler({ model: geminiModel() });
