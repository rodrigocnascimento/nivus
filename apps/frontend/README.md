# Nivus Frontend

Frontend do aplicativo Nivus construído com Vue 3, TypeScript, Tailwind CSS e shadcn-vue.

## Stack

- **Vue 3** - Framework JavaScript
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS
- **Vue Router** - Roteamento
- **VueUse** - Utilitários Vue
- **Biome** - Linting e formatação

## Scripts

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Linting
npm run lint

# Formatação
npm run format
```

## Estrutura

```
src/
├── app/
│   ├── routes/          # Configuração de rotas
│   └── providers/       # Providers (tema, etc.)
├── components/
│   ├── ui/              # Componentes shadcn-vue
│   └── layout/          # Componentes de layout
├── pages/               # Páginas da aplicação
├── assets/
│   └── styles/          # Estilos globais
└── lib/                 # Utilitários e configurações
```

## Tema

O aplicativo suporta tema claro e escuro com persistência no localStorage. As cores seguem a paleta definida no design system.

## Desenvolvimento

1. Instale as dependências: `npm install`
2. Execute o servidor de desenvolvimento: `npm run dev`
3. Acesse: http://localhost:8082

