export const site = {
  name: 'Guia de Achados',
  tagline: 'Achados úteis, escolhidos com critério.',
  description:
    'Guias de compra e curadoria independente de produtos para casa, tecnologia, cuidados pessoais e dia a dia.',
  instagram: '@guiadeachados',
  contactEmail: 'janiele.nascimento.2426@gmail.com',

  /** Frase obrigatória do Programa de Associados da Amazon. Não altere. */
  disclosure: 'Como Associado da Amazon, eu ganho com compras qualificadas.',

  /** Link usado nos botões que não tiverem URL própria no guia. */
  defaultAffiliateUrl: 'https://www.amazon.com.br/?tag=guiadeachad00-20',
} as const;

export const categories = {
  casa: {
    name: 'Casa',
    icon: 'house',
    description: 'Eletroportáteis, organização e conforto para o lar.',
    color: 'var(--cat-casa)',
  },
  tech: {
    name: 'Tech',
    icon: 'headphones',
    description: 'Áudio, energia e acessórios para o dia a dia digital.',
    color: 'var(--cat-tech)',
  },
  cuidados: {
    name: 'Cuidados Pessoais',
    icon: 'sparkles',
    description: 'Rotina de higiene, beleza e bem-estar.',
    color: 'var(--cat-cuidados)',
  },
  dia: {
    name: 'Dia a Dia',
    icon: 'backpack',
    description: 'Praticidade para trabalho, estudo e deslocamento.',
    color: 'var(--cat-dia)',
  },
  jogos: {
    name: 'Jogos e Lazer',
    icon: 'gamepad-2',
    description: 'Games, hobbies e diversão para todas as idades.',
    color: 'var(--cat-jogos)',
  },
} as const;

export type CategoryKey = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as [CategoryKey, ...CategoryKey[]];
