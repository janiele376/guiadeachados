import { getCollection } from 'astro:content';

/** Guias publicados (sem rascunhos), do mais novo para o mais antigo. */
export async function getPublishedGuides() {
  const guides = await getCollection('guias', (g) => !g.data.draft);
  return guides.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
