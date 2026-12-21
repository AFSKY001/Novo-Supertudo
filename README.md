# Novo-Supertudo

Aplicativo de gestão interna do Atacarejo Super Tudo. Substitui e evolui o app Super Tudo anterior.

## Stack

- React 19, TypeScript e Vite
- Supabase (banco, autenticação e Edge Functions, schema `novo_supertudo`)
- React Router DOM e react-aria-components
- Publicação na Cloudflare Pages

## Desenvolvimento

```bash
npm install
cp .env.example .env   # preencha VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY
npm run dev
```

As chaves públicas ficam só em variáveis de ambiente, nunca no repositório.

## Build

```bash
npm run build
```

Saída em `dist`. Na Cloudflare Pages: build `npm run build`, saída `dist`, `NODE_VERSION=22`.

## Documentação

A continuidade do projeto está em `CONTINUIDADE-NOVO-SUPERTUDO.md`.
