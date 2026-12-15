# Guia de Achados

Site de curadoria e guias de compra (HTML, CSS e JavaScript puros), feito para o Programa de Associados da Amazon Brasil. Não precisa de build nem de dependências.

## Estrutura

```
guia-de-achados/
├── index.html      # estrutura da página (cabeçalho, rodapé, aviso de cookies)
├── css/style.css   # estilos e paleta de cores
├── js/app.js       # rotas, guias, páginas institucionais e busca
└── img/logo.jpg    # logo do site
```

## Como testar localmente

Abra o `index.html` no navegador. Se preferir um servidor local:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Como publicar

**Netlify:** arraste a pasta `guia-de-achados` para o painel de deploy em app.netlify.com/drop.

**Vercel:** importe a pasta ou o repositório. Não é preciso configurar framework nem comando de build.

A navegação usa rotas por hash (`#/guias`, `#/sobre`...), então não exige nenhuma configuração de redirecionamento.

## O que personalizar antes de publicar

Tudo fica no `js/app.js`:

| O que | Onde |
|---|---|
| Link de afiliado | `const AFF` no começo do arquivo (vale para todos os botões) |
| Link diferente por botão | campo `picks` de cada guia (adicione o link como quarto item) |
| E-mail de contato | troque `[SEU-EMAIL-DE-CONTATO]` nas funções `sobre`, `privacidade` e `termos` |
| Nome ou razão social | troque `[SEU-NOME-OU-RAZÃO-SOCIAL]` na função `privacidade` |

Para cores, edite as variáveis no começo do `css/style.css` (`:root`).

## Como adicionar um novo guia

No `js/app.js`, copie um objeto da lista `POSTS` e altere os campos:

- `slug`: parte da URL, sem espaços ou acentos
- `cat`: `casa`, `tech`, `cuidados` ou `dia`
- `icon`, `date` (AAAA-MM-DD), `read` (minutos de leitura)
- `title`, `excerpt`, `intro`, `who`
- `sections`, `pros`, `cons`, `tips`, `picks`

## Regras de conformidade com a Amazon (não remover)

- A frase "Como Associado da Amazon, eu ganho com compras qualificadas." aparece na barra do topo, no início de cada guia e no rodapé.
- Não coloque preços em reais (R$) em nenhum texto ou card. Use botões como "Ver preço na Amazon" ou "Conferir oferta atual".
- Todo link de afiliado usa `target="_blank"` e `rel="nofollow sponsored noopener"`.
- Não use logotipos ou imagens oficiais da Amazon.
- Não afirme que testou um produto se não testou. Mantenha o texto de "Sobre Nós" fiel ao que você realmente faz.
- Mantenha o site no ar com conteúdo real antes de depender da aprovação no programa.

## Observações

- O aviso de cookies guarda a escolha no `localStorage` do navegador do visitante.
- As páginas de Privacidade e Termos são modelos gerais. Revise com atenção, e consulte um profissional se tiver dúvidas jurídicas.
