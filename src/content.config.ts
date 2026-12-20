import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryKeys } from './config/site';

const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.enum(categoryKeys),
    icon: z.string().default('shopping-bag'), // nome de um ícone do Lucide
    draft: z.boolean().default(false), // rascunho: não aparece no site
    cover: z.string().optional(), // imagem de capa (foto sua ou imagem permitida pela Amazon)
    coverAlt: z.string().optional(), // descrição da imagem (acessibilidade)
    date: z.coerce.date(),
    readTime: z.number().int().positive(),
    intro: z.string(),
    who: z.string(),
    pros: z.array(z.string()).default([]),
    cons: z.array(z.string()).default([]),
    tips: z.array(z.string()).default([]),
    // produtos exibidos no guia (cadastrados em src/content/produtos)
    picks: z.array(reference('produtos')).default([]),
  }),
});

const produtos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/produtos' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    cta: z.string().default('Ver preço na Amazon'),
    url: z.string().optional(), // link de afiliado; vazio = usa o padrão do site
    image: z.string().optional(), // imagem do produto (link do SiteStripe ou foto própria)
  }),
});

export const collections = { guias, produtos };
