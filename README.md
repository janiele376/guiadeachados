# Guia de Achados

Site de curadoria e guias de compra para o Programa de Associados da Amazon Brasil, feito com [Astro](https://astro.build) (gera HTML estático, sem servidor), ícones [Lucide](https://lucide.dev) e painel de administração com [Decap CMS](https://decapcms.org).

## Estrutura

```
guia-de-achados/
├── astro.config.mjs          # URL do site, sitemap e ícones
├── package.json
├── public/                   # arquivos servidos como estão
│   ├── admin/                # painel /admin (Decap CMS)
│   │   ├── index.html
│   │   └── config.yml        # campos do formulário de guias
│   ├── images/
│   │   ├── logo.jpg
│   │   └── uploads/          # imagens enviadas pelo painel
│   └── robots.txt
└── src/
    ├── config/site.ts        # nome, aviso de afiliado, link padrão, categorias
    ├── content.config.ts     # regras (schema) dos guias
    ├── content/guias/*.md    # UM ARQUIVO POR GUIA (começa vazio)
    ├── content/produtos/*.md # UM ARQUIVO POR PRODUTO (começa vazio)
    ├── components/           # Header, Footer, GuideCard, ProductPick, ProsCons...
    ├── layouts/              # BaseLayout (todas as páginas) e PageLayout (Markdown)
    ├── pages/                # cada arquivo vira uma URL
    │   ├── index.astro               -> /
    │   ├── guias/index.astro         -> /guias/
    │   ├── guias/[slug].astro        -> /guias/nome-do-guia/
    │   ├── categoria/[categoria].astro -> /categoria/casa/
    │   ├── sobre.md, privacidade.md, termos.md
    │   └── 404.astro
    ├── icons/                # SVGs próprios (opcional)
    └── styles/               # tokens.css (cores) e base.css (estilos globais)
```

## Comandos

Precisa do [Node.js](https://nodejs.org) 18.20 ou superior (recomendado 22).

```bash
npm install        # uma vez, instala as dependências
npm run dev        # servidor local em http://localhost:4321
npm run build      # gera o site final na pasta dist/
npm run preview    # testa o resultado do build
```

## Rotina do dia a dia

### Adicionar ou editar um guia

**Pelo painel:** acesse `seusite.com/admin/` (veja "Painel de administração" abaixo).

**Pelo código:** crie um arquivo em `src/content/guias/` (copie um existente). O nome do arquivo vira a URL. Campos principais:

| Campo | O que é |
|---|---|
| `draft` | `true` = rascunho, não aparece no site |
| `title`, `excerpt`, `intro`, `who` | textos do guia |
| `category` | `casa`, `tech`, `cuidados` ou `dia` |
| `icon` | nome de um ícone do Lucide (veja lucide.dev/icons) |
| `pros`, `cons`, `tips`, `picks` | opcionais; a seção só aparece se tiver itens |
| `picks` | lista de produtos do guia (nomes dos arquivos de `src/content/produtos/`, sem `.md`) |
| corpo do arquivo | seções em Markdown (`## Subtítulo`) |

### Adicionar, editar ou excluir um produto

Cada produto é um arquivo em `src/content/produtos/` com `title`, `description`, `cta` (texto do botão) e `url` (link de afiliado). Para um produto aparecer em um guia, coloque o nome do arquivo (sem `.md`) na lista `picks` do guia. O mesmo produto pode aparecer em vários guias, e corrigir o link em um lugar atualiza todos.

- **Editar:** altere o arquivo do produto (ou use Produtos no painel).
- **Tirar de um guia:** remova o nome da lista `picks` do guia.
- **Excluir de vez:** apague o arquivo do produto e tire-o de todos os `picks`, senão o build acusa erro.

### Imagem do produto

O produto tem um campo opcional `image`. Use só imagens permitidas pelo Programa de Associados:

- o endereço da imagem gerado pelo **SiteStripe** (opção "Imagem" na página do produto; copie o `src="..."` e coloque `https:` na frente se começar com `//`), ou
- uma foto que **você mesma** tirou do produto (envie pelo painel).

Nunca salve a foto da página da Amazon para subir no site. Sem `image`, o cartão aparece só com texto.

### Link de afiliado padrão

Se `url` estiver vazio no produto, vale o `defaultAffiliateUrl` de `src/config/site.ts`.

### Trocar o ícone de um guia ou categoria

Guias: campo `icon`. Categorias: `src/config/site.ts`. Use sempre o nome do Lucide, sem prefixo (ex.: `headphones`).

### Mudar cores

`src/styles/tokens.css`.

### Pendências antes de publicar

- `src/config/site.ts`: troque `[SEU-EMAIL-DE-CONTATO]`.
- `src/pages/privacidade.md`: troque `[SEU-NOME-OU-RAZÃO-SOCIAL]` e o e-mail.
- `src/pages/sobre.md` e `termos.md`: troque o e-mail.
- `astro.config.mjs` e `public/robots.txt`: troque `https://guiadeachados.netlify.app` pela URL real.

## Publicação

**Netlify ou Vercel:** conecte o repositório do GitHub. Configuração:

- Build command: `npm run build`
- Publish/output directory: `dist`

Cada commit na branch `main` publica o site sozinho.

## Painel de administração (/admin)

O painel usa Decap CMS: você preenche um formulário e ele grava o guia como arquivo `.md` direto no repositório (um commit por alteração). O site é republicado automaticamente.

Configuração única de login (no Netlify):

1. Painel do Netlify > Site configuration > Access & security > OAuth.
2. Em "Authentication providers", instale o GitHub (precisa de um OAuth App criado no GitHub).
3. Acesse `seusite.com/admin/` e entre com o GitHub.

No Vercel o login exige um servidor OAuth próprio, então o Netlify é o caminho mais simples. O repositório e a branch estão em `public/admin/config.yml`. Se o painel não funcionar, dá para editar os arquivos em `src/content/guias/` direto pelo GitHub ou pelo computador.

## Regras de conformidade com a Amazon (não remover)

- A frase "Como Associado da Amazon, eu ganho com compras qualificadas." aparece na barra do topo, no início de cada guia e no rodapé (vem de `site.disclosure`).
- Não coloque preços em reais em nenhum texto. Use botões como "Ver preço na Amazon".
- Todo botão de afiliado já sai com `target="_blank"` e `rel="nofollow sponsored noopener"`.
- Não use logotipos da Amazon. Só use imagens de produtos pelas ferramentas oficiais do programa (como o SiteStripe) ou fotos suas, nunca copiando da página.
- Não afirme que testou um produto se não testou.
- Mantenha conteúdo real publicado antes de depender da aprovação no programa.

As páginas de Privacidade e Termos são modelos gerais. Revise antes de publicar.

## Começando do zero

O projeto vem sem guias e sem produtos (a home mostra "Os primeiros guias estão a caminho"). No build, os avisos "No files found" são normais enquanto as pastas estiverem vazias. Fluxo recomendado: cadastre os produtos em **Produtos**, depois crie o guia em **Guias e Reviews**, marque o rascunho se ainda não quiser publicar, e escolha os produtos na lista do guia.
