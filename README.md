# Nivus - Saúde e Exercícios

Aplicativo web moderno para acompanhamento de saúde e exercícios, construído com Vue 3, NestJS, TypeScript, Prisma e PostgreSQL.

## 🏗️ Arquitetura

Este é um monorepo contendo:

- **Frontend** (`apps/frontend`) - Vue 3 + Vite + TypeScript + Tailwind CSS
- **Backend** (`apps/backend`) - NestJS + Prisma + PostgreSQL
- **Packages** (`packages/`) - Bibliotecas compartilhadas (reservado para futuro)

## 🚀 Início Rápido

### Pré-requisitos

- Node.js 18+
- Docker e Docker Compose
- npm ou pnpm

### Executando com Docker (Recomendado)

```bash
# Clone o repositório
git clone <repository-url>
cd nivus

# Execute com Docker Compose
docker compose up -d

# Ou use os scripts npm
npm run docker:up
```

### Executando Localmente

```bash
# Instalar dependências
npm install

# Executar backend e postgres via Docker
docker compose up -d postgres backend

# Executar frontend localmente (em outro terminal)
cd apps/frontend
npm install
npm run dev
```

**Nota**: Para desenvolvimento, recomendamos executar o frontend localmente (Vite dev server) e o backend via Docker. Isso oferece melhor performance e hot-reload.

## 🌐 Acessos

- **Frontend**: http://localhost:8082
- **Backend API**: http://localhost:8081
- **Health Check**: http://localhost:8081/health
- **PostgreSQL**: localhost:5432

## 📁 Estrutura do Projeto

```
nivus/
├── apps/
│   ├── frontend/          # Vue 3 + Vite + Tailwind
│   │   ├── src/
│   │   │   ├── app/       # Configurações da app
│   │   │   ├── components/ # Componentes Vue
│   │   │   ├── pages/     # Páginas da aplicação
│   │   │   └── lib/       # Utilitários
│   │   └── package.json
│   └── backend/           # NestJS + Prisma
│       ├── src/
│       │   ├── core/      # Cross-cutting concerns
│       │   ├── modules/   # Módulos de negócio
│       │   └── shared/    # Utilitários compartilhados
│       ├── prisma/        # Schema e migrações
│       └── package.json
├── packages/              # Bibliotecas compartilhadas
├── docker-compose.yml     # Configuração Docker
└── package.json           # Configuração do monorepo
```

## 🛠️ Scripts Disponíveis

### Monorepo

```bash
# Desenvolvimento (ambos frontend e backend)
npm run dev

# Build completo
npm run build

# Linting completo
npm run lint

# Formatação completa
npm run format

# Docker
npm run docker:up      # Subir containers
npm run docker:down    # Parar containers
npm run docker:build   # Build das imagens
```

### Frontend

```bash
cd apps/frontend

npm run dev        # Servidor de desenvolvimento
npm run build      # Build para produção
npm run preview    # Preview do build
npm run lint       # Linting
npm run format     # Formatação
```

### Backend

```bash
cd apps/backend

npm run start:dev           # Servidor de desenvolvimento
npm run build              # Build para produção
npm run start:prod         # Executar em produção
npm run lint               # Linting
npm run format             # Formatação
npm run prisma:generate    # Gerar cliente Prisma
npm run prisma:migrate:dev # Executar migrações
npm run prisma:studio      # Interface Prisma Studio
```

## 🎨 Design System

### Paleta de Cores

- **Primária**: `#6CC5A1` (verde menta pastel)
- **Secundária**: `#89A8F2` (azul lavanda)
- **Acento**: `#F5B971` (pêssego pastel)
- **Fundo claro**: `#F7F8FA`
- **Fundo escuro**: `#0F1216`
- **Texto claro**: `#101316`
- **Texto escuro**: `#E7EBF3`

### Tema

- Suporte a tema claro e escuro
- Toggle de tema com persistência no localStorage
- Mobile-first design
- Componentes baseados em shadcn-vue

## 🔧 Configuração

### Variáveis de Ambiente

#### Backend

```env
PORT=8081
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/appdb
JWT_SECRET=your-jwt-secret-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
FACEBOOK_CLIENT_ID=your-facebook-client-id
FACEBOOK_CLIENT_SECRET=your-facebook-client-secret
TWITTER_CLIENT_ID=your-twitter-client-id
TWITTER_CLIENT_SECRET=your-twitter-client-secret
```

#### Frontend

```env
VITE_API_BASE_URL=http://localhost:8081
```

## 📚 Módulos

### Adicionando um Módulo

1. Crie a pasta em `apps/backend/src/modules/novo-modulo/`
2. Implemente a estrutura: `application/`, `domain/`, `infrastructure/`, `presentation/`
3. Crie o `novo-modulo.module.ts`
4. Adicione o import no `app.module.ts`

### Removendo um Módulo

1. Remova a pasta do módulo
2. Remova o import do `app.module.ts`
3. O módulo será "desligado" sem quebrar o build

## 🧪 Desenvolvimento

### Linting e Formatação

O projeto usa Biome para linting e formatação:

```bash
# Linting
npm run lint

# Formatação
npm run format
```

### Banco de Dados

```bash
# Executar migrações
cd apps/backend
npm run prisma:migrate:dev

# Abrir Prisma Studio
npm run prisma:studio

# Reset do banco
npm run prisma:migrate:reset
```

## 🐳 Docker

### Serviços

- **postgres**: Banco PostgreSQL na porta 5432
- **backend**: API NestJS na porta 8081
- **frontend**: App Vue na porta 8082

### Health Checks

- PostgreSQL: `pg_isready`
- Backend: `GET /health`

## 📋 Critérios de Aceite

- ✅ `docker compose up` sobe todos os serviços
- ✅ `GET http://localhost:8081/health` retorna `{ status: "ok" }`
- ✅ `http://localhost:8082` abre o app com dark mode funcional
- ✅ Rotas `/`, `/auth`, `/dashboard` funcionam (placeholders)
- ✅ Remoção de módulos não quebra o build
- ✅ Scripts `lint` e `format` funcionam em ambas apps

## 🚧 Status

Este é um projeto em desenvolvimento. A infraestrutura inicial está pronta, mas as funcionalidades de negócio ainda precisam ser implementadas.

### Próximos Passos

1. Implementar autenticação real
2. Criar CRUD completo de usuários
3. Implementar funcionalidades de saúde e exercícios
4. Adicionar testes automatizados
5. Configurar CI/CD

## 📄 Licença

Este projeto é privado e proprietário.

