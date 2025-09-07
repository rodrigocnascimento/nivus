# Nivus Backend

Backend API do aplicativo Nivus construído com NestJS, TypeScript, Prisma e PostgreSQL.

## Stack

- **NestJS** - Framework Node.js
- **TypeScript** - Tipagem estática
- **Prisma** - ORM para banco de dados
- **PostgreSQL** - Banco de dados
- **Passport** - Autenticação
- **JWT** - Tokens de autenticação
- **OAuth** - Google, Facebook, Twitter
- **Biome** - Linting e formatação

## Scripts

```bash
# Desenvolvimento
npm run start:dev

# Build para produção
npm run build

# Executar em produção
npm run start:prod

# Linting
npm run lint

# Formatação
npm run format

# Prisma
npm run prisma:generate
npm run prisma:migrate:dev
npm run prisma:studio
```

## Estrutura

```
src/
├── core/                    # Cross-cutting concerns
│   ├── config/             # Configurações e validação
│   └── logger/             # Sistema de logs
├── modules/                # Módulos de negócio
│   ├── auth/               # Autenticação (OAuth + JWT)
│   ├── users/              # CRUD de usuários
│   └── health/             # Health checks
├── shared/                 # Utilitários compartilhados
└── main.ts                 # Ponto de entrada
```

## Variáveis de Ambiente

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

## Endpoints

- `GET /health` - Health check
- `GET /auth/providers` - Lista providers de autenticação
- `POST /auth/login` - Login com email/senha
- `GET /auth/google` - OAuth Google
- `GET /auth/facebook` - OAuth Facebook
- `GET /auth/twitter` - OAuth Twitter
- `GET /users` - Lista usuários
- `GET /users/:id` - Busca usuário por ID

## Desenvolvimento

1. Instale as dependências: `npm install`
2. Configure as variáveis de ambiente
3. Execute as migrações: `npm run prisma:migrate:dev`
4. Execute o servidor: `npm run start:dev`
5. Acesse: http://localhost:8081

