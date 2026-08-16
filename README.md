# Portfólio — Sistemas Personalizados para Pequenos Negócios

Site comercial em React + TypeScript + Vite + Tailwind CSS, feito para apresentar seus serviços de desenvolvimento de sistemas sob medida e gerar contatos de clientes.

## Estrutura do projeto

```
src/
  components/
    layout/     Header e Footer
    sections/   Cada seção da página (Hero, Problemas, Soluções, etc.)
    ui/         Componentes reutilizáveis (Card, Button, SectionHeading...)
  data/         Conteúdo editável (config.ts, projects.ts, solutions.ts, businesses.ts)
  pages/        Home.tsx monta todas as seções na ordem final
```

## Como instalar

```bash
npm install
```

## Como executar localmente

```bash
npm run dev
```

Abre em `http://localhost:5173`.

## Como gerar o build de produção

```bash
npm run build
```

Os arquivos finais ficam em `dist/`. Para conferir o build antes de publicar:

```bash
npm run preview
```

## Como publicar

**Vercel (recomendado, gratuito):**
1. Suba o projeto para um repositório no GitHub.
2. Acesse [vercel.com](https://vercel.com), importe o repositório.
3. Framework preset: Vite. Build command: `npm run build`. Output: `dist`.

**GitHub Pages:**
1. `npm install -D gh-pages`
2. Adicione `"homepage": "https://SEU_USUARIO.github.io/SEU_REPO"` no `package.json`.
3. Adicione os scripts `"predeploy": "npm run build"` e `"deploy": "gh-pages -d dist"`.
4. Rode `npm run deploy`.

## Onde alterar suas informações

Tudo fica centralizado em **`src/data/config.ts`**:

| Campo             | O que é                                             |
|-------------------|------------------------------------------------------|
| `name`            | Seu nome, exibido no header, rodapé e título da página |
| `whatsappNumber`  | Número no formato internacional, só números (ex: `5511999999999`) |
| `email`           | Seu e-mail de contato                                |
| `githubUrl`       | Link do seu GitHub                                   |
| `linkedinUrl`     | Link do seu LinkedIn                                 |

O botão do WhatsApp e o formulário de contato usam `whatsappNumber` automaticamente — basta preencher esse campo para que tudo funcione.

## Onde adicionar novos projetos (cases)

Edite **`src/data/projects.ts`** e adicione um novo objeto ao array `projects`, seguindo o mesmo formato do projeto da clínica odontológica. Marque `featured: true` no projeto que deve aparecer em destaque na seção "Projeto em destaque".

## Onde adicionar screenshots

No projeto correspondente em `src/data/projects.ts`, o campo `screenshotPlaceholder` mostra um texto de espaço reservado (ex: `[SCREENSHOT DO SISTEMA DA CLÍNICA]`). Quando tiver a imagem real:

1. Coloque o arquivo em `src/assets/` (ex: `src/assets/clinica-dashboard.png`).
2. Em `src/components/sections/FeaturedProject.tsx`, substitua o bloco do placeholder por uma tag `<img>` importando a imagem.

## Onde alterar links sociais e navegação

Os itens de menu do header ficam em `src/components/layout/Header.tsx` (array `navItems`) e os links do rodapé em `src/components/layout/Footer.tsx` (array `links`).

## Conteúdo editável rapidamente

- **Soluções oferecidas:** `src/data/solutions.ts`
- **Exemplos de negócios:** `src/data/businesses.ts`
- **Preços:** `src/components/sections/Pricing.tsx` (array `plans`)
- **Etapas do processo:** `src/components/sections/HowItWorks.tsx` (array `steps`)

## Observações importantes

- Nenhum depoimento, cliente, número de telefone ou resultado financeiro foi inventado. Os campos `[SEU_WHATSAPP...]`, `[SEU_EMAIL]`, `[LINK_DO_GITHUB]` e `[LINK_DO_LINKEDIN]` em `config.ts` e o placeholder de foto em `About.tsx` precisam ser preenchidos por você antes de publicar.
- O único projeto apresentado (clínica odontológica) usa apenas informações reais fornecidas por você.
- O site respeita `prefers-reduced-motion` e foi construído com HTML semântico, labels em todos os campos de formulário e estados de foco visíveis para acessibilidade.
