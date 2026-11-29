# Trilhas de estudo

Site estático em React + Vite + TypeScript com planos de estudo semanais. Cada semana tem tarefas com checklist, um conceito explicado em três formas (analogia da Pedagogia, exemplo do cotidiano e mapa mental) e perguntas de entrevista com resposta.

O progresso é salvo no `localStorage` de cada navegador, então não há backend nem login.

## Rodar

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O resultado fica em `dist/`. O projeto usa `HashRouter` e `base: './'`, então funciona em qualquer hospedagem estática, inclusive em subpasta do GitHub Pages.

## Adicionar uma trilha

1. Crie `src/trilhas/minha-trilha.json` seguindo o formato de `src/types.ts` (use `java.json` como modelo).
2. Importe o arquivo em `src/trilhas/index.ts` e inclua na lista `trilhas`.

Cada trilha tem `id`, `titulo`, `subtitulo`, `sigla` e uma lista de `semanas`. Cada semana tem `tarefas`, um `conceito` (`analogia`, `cotidiano`, `mapa`) e `perguntas`.

## Publicar no GitHub Pages

1. Suba o projeto para um repositório no GitHub (branch `main`).
2. Em **Settings > Pages**, escolha **GitHub Actions** como fonte.
3. A cada push na `main`, o workflow em `.github/workflows/deploy.yml` faz o build e publica.

## Estrutura

```
src/
  components/   Home, TrilhaPage, Conceito, Progresso
  trilhas/      um JSON por trilha + index.ts
  search.ts     busca sem acento e sem diferença de maiúsculas
  storage.ts    progresso no localStorage
  theme.ts      tema claro e escuro
```
