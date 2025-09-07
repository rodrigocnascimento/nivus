# PROMPT — Casca inicial de app web (mobile-first) Saúde/Exercícios

## Objetivo

Crie **APENAS a infraestrutura inicial** (casca) de um aplicativo web moderno para acompanhamento de saúde e exercícios, com **frontend (Vue)** e **backend (NestJS)**, usando **TypeScript** em toda a stack, **Prisma + PostgreSQL**, **Docker Compose**, **ports fixas** (backend **8081**, frontend **8082**), **clean architecture**, **código modular** e **Biome** para checagem de estilo.
**Nada de features de negócio**: só o esqueleto, módulos vazios com rotas/páginas básicas, pastas, configs, scripts e README.

---

## Branding & UI (apenas estrutura e tema)

* **Vibe:** saúde, atividade física, leve, profissional.
* **Mobile-first** (mas web).
* **Dark mode obrigatório** com toggle (persistência via localStorage).
* **Paleta tom pastel (sugestão):**

  * Primária: `#6CC5A1` (verde menta pastel)
  * Secundária: `#89A8F2` (azul lavanda)
  * Acento: `#F5B971` (pêssego pastel)
  * Fundo claro: `#F7F8FA`
  * Fundo escuro: `#0F1216`
  * Texto claro: `#101316`
  * Texto escuro: `#E7EBF3`
* **Tipografia**: sistema (Inter/Roboto preferencial se disponível via CDN/NPM; apenas configurar, sem incorporar arquivos).
* **Component library:** usar **shadcn-vue** (porta do shadcn para Vue). Se precisar, gerar tokens e temas para claro/escuro.

---

## Frontend (Vue)

* **Stack:** Vue 3 + Vite + TypeScript + **Tailwind CSS** + **shadcn-vue**.
* **Padrões:** mobile-first, rotas preguiçosas (code-splitting), layout base com **Header** (logo/tema) e **Bottom Nav** minimalista para mobile.
* **Sem lógica de negócio**: apenas páginas placeholder e componentes base.
* **Estrutura sugerida:**

  ```
  apps/frontend/
    src/
      app/
        routes/
          index.ts              # registro de rotas
        providers/
          theme.ts               # tema, dark mode, CSS vars
      components/
        ui/                      # shadcn-vue gerados
        layout/
          AppShell.vue
          Header.vue
          BottomNav.vue
          ThemeToggle.vue
      pages/
        Home.vue                 # / (placeholder)
        Auth.vue                 # /auth (placeholder)
        Dashboard.vue            # /dashboard (placeholder)
      assets/
        styles/
          tailwind.css
      lib/
        config.ts                # baseURL API (8081), etc.
      main.ts
      env.d.ts
    index.html
    vite.config.ts
    tailwind.config.ts
    postcss.config.js
    shadcn.config.ts
    package.json
    biome.json
    README.md
  ```
* **Requisitos adicionais:**

  * Configurar **Tailwind** com as cores da paleta via `theme.extend`.
  * **Dark mode:** `class` strategy no Tailwind; toggle salva preferência.
  * **Env:** `VITE_API_BASE_URL=http://localhost:8081` (consumo futuro).
  * Rotas: `/`, `/auth`, `/dashboard` (placeholders simples).
  * Scripts npm: `dev`, `build`, `preview`, `lint` (Biome), `format` (Biome).

---

## Backend (NestJS)

* **Stack:** **NestJS (última versão)** + **Prisma** + **PostgreSQL**.
* **Porta obrigatória:** **8081**.
* **Autenticação (casca, sem fluxo completo):**

  * Preparar módulo **Auth** com duas estratégias **sem implementar lógica real**:

    1. **OAuth** via **Auth.js Core** *ou* **Passport** (estruturar providers para Google, Facebook, Twitter).
    2. **JWT** básica (guard + strategy, endpoints vazios).
  * Apenas endpoints placeholder e middlewares/guards vazios com TODO.
* **Arquitetura:** Clean Architecture / Clean Code, módulos fortemente **modulares** — remover um diretório deve “desligar” o módulo com mínimas alterações (ex.: remover entrada do module registry).
* **Estrutura sugerida:**

  ```
  apps/backend/
    src/
      core/                     # cross-cutting: logger, config, exceptions
        config/
          config.module.ts
          env.validation.ts
        logger/
      modules/
        auth/                   # casca OAuth + JWT (sem lógica final)
          application/
          domain/
          infrastructure/
            strategies/         # jwt.strategy.ts, google.strategy.ts (TODO), etc.
          presentation/
            auth.controller.ts  # rotas /auth/*
          auth.module.ts
        users/                  # CRUD placeholder
          application/
          domain/
          infrastructure/
          presentation/
          users.module.ts
        health/                 # /health liveness/readiness
          health.controller.ts
          health.module.ts
      shared/
        utils/
      main.ts
    prisma/
      schema.prisma             # modelos mínimos: User, Account (p/ OAuth), Session (se necessário), Token
      migrations/               # vazio inicialmente
    package.json
    nest-cli.json
    tsconfig.json
    biome.json
    README.md
  ```
* **Configuração & Env:**

  * `PORT=8081`
  * `DATABASE_URL=postgresql://postgres:postgres@postgres:5432/appdb`
  * **Chaves OAuth** (apenas placeholders): `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET`, `TWITTER_CLIENT_ID`, `TWITTER_CLIENT_SECRET`.
  * `JWT_SECRET` (placeholder).
* **Healthchecks:** `/health` (liveness/readiness) retornando `{ status: "ok" }`.
* **Scripts npm:** `start:dev`, `start`, `build`, `lint`, `format`, `prisma:generate`, `prisma:migrate:dev` (apenas preparado).

---

## Monorepo & Tooling

* **Layout:** `apps/frontend`, `apps/backend`, `packages/*` (reservado para libs futuras, vazio por ora).
* **Gerenciador:** npm ou pnpm (sugerir `pnpm`, mas aceitar ambos).
* **Biome** em **todas** as pastas (configs e scripts).
* **TS estrito** (`"strict": true`).
* **EditorConfig** e `.nvmrc` opcionais (sem conteúdo complexo).

---

## Docker & Docker Compose (obrigatório)

* **Services:**

  * `postgres`: imagem oficial, DB `appdb`, user `postgres/postgres`, volume nomeado.
  * `backend`: build `apps/backend`, expõe **8081**, depende de `postgres`.
  * `frontend`: build `apps/frontend`, expõe \*\*8082`, depende de `backend\`.
* **Saúde:**

  * Healthcheck para `postgres` e `backend` (`/health`).
* **Volumes:**

  * `postgres_data` persistente.
* **Rede:**

  * Bridge padrão.
* **Comandos de inicialização:**

  * Rodar `prisma generate` no container backend na subida.
* **Arquivo:** `docker-compose.yml` na raiz do monorepo.

---

## Modularidade (requisito forte)

* Cada **módulo** em `apps/backend/src/modules/<modulo>` deve conter **application / domain / infrastructure / presentation** e **module.ts** próprio.
* Registro de módulos centralizado em `app.module.ts` com **mínima dependência** cruzada. Remover o diretório + retirar import no `app.module.ts` deve “desligar” o módulo sem erro.
* Frontend: páginas/rotas em `src/pages/*` e componentes desacoplados em `src/components/*`. Remoção de uma rota não deve quebrar o shell do app.

---

## Entregáveis mínimos

1. Monorepo com as pastas e arquivos listados.
2. **Frontend** executando com tema claro/escuro, layout base, rotas `/`, `/auth`, `/dashboard` (placeholders).
3. **Backend** Nest ouvindo em **8081**, rotas:

   * `GET /health` → `{ status: "ok" }`
   * `GET /auth/providers` (placeholder listando “google”, “facebook”, “twitter”, “jwt”)
   * `POST /auth/login` (placeholder 200 com body vazio)
4. **Prisma** configurado + `schema.prisma` com modelos mínimos (User e entidades necessárias para futura OAuth/JWT; sem lógica).
5. **Compose** subindo `postgres`, `backend (8081)`, `frontend (8082)` com healthchecks.
6. **Biome** configurado e scripts `lint`/`format` operando em ambas apps.
7. **README raiz** explicando: requisitos, como subir com Docker, scripts principais, estrutura de pastas, variáveis de ambiente e como remover/adicionar módulos.

---

## O que **NÃO** fazer

* Não implementar lógica de autenticação real, fluxos de negócio, dashboards ou integrações externas.
* Não criar telas complexas; apenas placeholders minimalistas.
* Não adicionar bibliotecas além das estritamente necessárias para a **casca**.
* Não criar testes automatizados agora (apenas preparar estrutura para futuro, se muito).

---

## Critérios de Aceite (checagem rápida)

* `docker compose up` sobe **Postgres + Backend:8081 + Frontend:8082**.
* `GET http://localhost:8081/health` → `{ status: "ok" }`.
* `http://localhost:8082` abre o app com **dark mode** funcional (toggle).
* Rotas mínimas existem e não quebram (placeholders).
* Remover `apps/backend/src/modules/users` + retirar import no `app.module.ts` NÃO quebra build.
* Scripts `lint` e `format` (Biome) rodam nas duas apps sem erro.

