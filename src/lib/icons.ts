import { icons } from '@iconify-json/lucide';

const FALLBACK = 'shopping-bag';

/**
 * Devolve o nome do ícone no formato "lucide:nome".
 * Se o nome não existir no Lucide (ex.: digitado em português), usa um ícone padrão
 * em vez de quebrar o build do site.
 */
export function lucideIcon(name?: string): string {
  const key = (name ?? '').trim().toLowerCase();
  const exists = key in icons.icons || (icons.aliases ? key in icons.aliases : false);
  return `lucide:${exists ? key : FALLBACK}`;
}
