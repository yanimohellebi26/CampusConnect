/**
 * Compare l'assistant à la recherche par mots sur un jeu de demandes annotées.
 *   npm run eval                 (demandes.json ; clé Gemini lue dans le .env de la racine, environ 80 appels)
 *   npm run eval -- --controle   (demandes-controle.json, qui n'a pas servi à régler la consigne)
 *   npm run eval -- --mots       (recherche par mots seule, sans appel)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { runAssistant } from '../server/assistant';
import { geminiModel } from '../server/gemini';
import { buildCatalog, searchByWords } from '../src/campus/catalog';

interface Case {
  demande: string;
  attendu: string[];
}

const suffix = process.argv.includes('--controle') ? '-controle' : '';
const cases = JSON.parse(readFileSync(`eval/demandes${suffix}.json`, 'utf8')) as Case[];
const catalog = buildCatalog();
const known = new Set(catalog.map((card) => card.id));
for (const id of cases.flatMap((c) => c.attendu)) if (!known.has(id)) throw new Error(`Fiche inconnue : ${id}`);

/** F1 entre fiches rendues et attendues ; quand rien n'est attendu, il faut ne rien rendre. */
function f1(got: string[], expected: string[]): number {
  if (expected.length === 0) return got.length === 0 ? 1 : 0;
  const hits = got.filter((id) => expected.includes(id)).length;
  return hits === 0 ? 0 : (2 * hits) / (got.length + expected.length);
}

const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;

function summary(name: string, answers: string[][]) {
  const pairs = cases.map((c, i) => ({ got: answers[i], expected: c.attendu }));
  const answerable = pairs.filter((p) => p.expected.length > 0);
  const empty = pairs.filter((p) => p.expected.length === 0);
  return {
    systeme: name,
    premiere_fiche_juste: `${answerable.filter((p) => p.expected.includes(p.got[0])).length}/${answerable.length}`,
    f1_moyen: Number(mean(answerable.map((p) => f1(p.got, p.expected))).toFixed(2)),
    refus_justes: `${empty.filter((p) => p.got.length === 0).length}/${empty.length}`,
  };
}

const byWords = cases.map((c) => searchByWords(c.demande, catalog).map((card) => card.id));
const results = [summary('recherche par mots', byWords)];
let byModel: string[][] | undefined;

if (!process.argv.includes('--mots')) {
  const model = geminiModel();
  if (!model) throw new Error('VERTEX_API_KEY et VERTEX_PROJECT manquent.');
  let calls = 0;
  let failures = 0;
  const durations: number[] = [];
  byModel = new Array<string[]>(cases.length);
  const queue = cases.map((c, i) => [c, i] as const);
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let next = queue.shift(); next; next = queue.shift()) {
        const [{ demande }, index] = next;
        const start = Date.now();
        try {
          const answer = await runAssistant(
            (...args) => (calls++, model(...args)),
            catalog,
            demande,
            [],
            AbortSignal.timeout(20_000),
          );
          byModel![index] = answer.cards.map((card) => card.id);
        } catch (error) {
          failures++;
          console.error(demande, error instanceof Error ? error.message : error);
          // Comme en ligne : un échec du modèle donne la recherche par mots.
          byModel![index] = byWords[index];
        }
        durations.push(Date.now() - start);
      }
    }),
  );
  results.push(summary('assistant', byModel));
  durations.sort((a, b) => a - b);
  console.log(
    `${calls} appels, ${failures} échec(s), réponse médiane ${durations[Math.floor(durations.length / 2)]} ms, la plus longue ${durations.at(-1)} ms`,
  );
}

console.table(results);
const details = cases.map((c, i) => ({ ...c, mots: byWords[i], assistant: byModel?.[i] }));
for (const d of details) {
  const got = d.assistant ?? d.mots;
  if (f1(got, d.attendu) < 1) console.log(`- ${d.demande}\n    attendu ${d.attendu.join(', ') || 'rien'} ; rendu ${got.join(', ') || 'rien'}`);
}
if (byModel) {
  writeFileSync(
    `eval/resultats${suffix}.json`,
    JSON.stringify({ date: new Date().toISOString().slice(0, 10), resultats: results, details }, null, 2) + '\n',
  );
}
