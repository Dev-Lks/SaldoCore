# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

# 💰 Contas.cc - Personal Finance Manager

Uma aplicação web moderna para gerenciamento de finanças pessoais, desenvolvida com React, TypeScript e Tailwind CSS.

## 🎯 Características

- ✅ **Gerenciamento de Transações** - Crie, edite, delete e visualize suas transações
- 💰 **Resumo Financeiro** - Dashboard com receitas, despesas e saldo em tempo real
- 🔍 **Filtros Avançados** - Busque por descrição, tipo, categoria e intervalo de datas
- 📊 **Resumo por Categoria** - Visualize quanto está sendo gasto em cada categoria
- 🎨 **Design Moderno** - Interface limpa e intuitiva com Tailwind CSS
- ⚡ **Performance** - Construído com React 19 e otimizado para velocidade
- 🛡️ **Tipagem Forte** - TypeScript para melhor segurança de tipo
- ✔️ **Validação de Formulário** - Zod + React Hook Form para validação robusta
- 📱 **Responsive Design** - Funciona perfeitamente em desktop, tablet e mobile

## 🏗️ Arquitetura

O projeto segue uma arquitetura em camadas bem organizada:

```
src/
├── components/      # Componentes React reutilizáveis
│   ├── TransactionForm.tsx    # Formulário com validação
│   ├── TransactionList.tsx    # Tabela de transações
│   ├── Summary.tsx            # Cartas de resumo
│   ├── FilterBar.tsx          # Barra de filtros
│   └── Toast.tsx              # Sistema de notificações
├── hooks/           # Custom hooks para lógica de negócio
│   ├── useTransactions.ts      # Gerenciamento de transações
│   ├── useSummary.ts           # Cálculo de resumo
│   └── useFilteredTransactions.ts # Filtragem de dados
├── api/             # Camada de integração com API
│   └── transactions.ts         # Endpoints da API
├── types.ts         # Definições de tipos TypeScript
├── App.tsx          # Componente principal
└── main.tsx         # Ponto de entrada
```

## 🚀 Quick Start

### Pré-requisitos

- Node.js 18+
- pnpm (ou npm/yarn)

### Instalação

```bash
# Clone o repositório
git clone <seu-repo>
cd contascc

# Instale as dependências
pnpm install

# Configure a URL da API (opcional)
echo "VITE_API_URL=http://localhost:8080" > .env.local
```

### Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
pnpm run dev

# O app estará disponível em http://localhost:5173
```

### Build para Produção

```bash
# Crie o build otimizado
pnpm run build

# Visualize o build
pnpm run preview
```

## 📦 Dependências Principais

| Pacote | Versão | Propósito |
|--------|--------|----------|
| react | ^19.1.1 | Framework UI |
| typescript | ~5.9.3 | Tipagem estática |
| tailwindcss | ^4.1.16 | Estilização CSS |
| react-hook-form | ^7.65.0 | Gerenciamento de formulários |
| zod | ^4.1.12 | Validação de schemas |
| axios | ^1.12.2 | Cliente HTTP |
| date-fns | ^4.1.0 | Manipulação de datas |
| lucide-react | ^0.548.0 | Ícones SVG |

## 🔌 Integração com API Backend

A aplicação espera uma API Spring Boot rodando em `http://localhost:8080` (ou configure via `VITE_API_URL`).

### Endpoints Esperados

```
GET  /api/transactions           # Listar todas as transações
GET  /api/transactions/:id       # Obter transação por ID
GET  /api/transactions/summary   # Resumo das transações
POST /api/transactions/create    # Criar nova transação
PUT  /api/transactions/:id       # Atualizar transação
DELETE /api/transactions/:id     # Deletar transação
```

### Formato da Transação

```typescript
interface Transaction {
  id?: number
  description: string
  value: number
  type: 'INCOME' | 'EXPENSE'
  category: string
  date: string // ISO date (yyyy-mm-dd)
}
```

## 🎨 Customização

### Cores do Tema

As cores podem ser customizadas no `tailwind.config.cjs`. Atualmente usa a paleta Indigo/Purple do Tailwind.

### Categorias

Para adicionar novas categorias, edite `src/types.ts`:

```typescript
export const EXPENSE_CATEGORIES = {
  FOOD: 'Alimentação',
  TRANSPORT: 'Transporte',
  // Adicione mais aqui
} as const
```

## 📊 Features Técnicas

### Custom Hooks

- **useTransactions()** - Gerencia estado e operações de transações
- **useSummary()** - Calcula totais e resumos memoizados
- **useFilteredTransactions()** - Filtra transações com otimização de performance

### Sistema de Notificações

Toast notifications com diferentes tipos: `success`, `error`, `warning`, `info`

```tsx
const { addToast } = useToast()
addToast('Operação realizada!', 'success', 5000)
```

### Validação de Formulário

Validação integrada com Zod + React Hook Form:

```typescript
const schema = z.object({
  description: z.string().min(3),
  value: z.number().positive(),
  // ...
})
```

## 🔐 Boas Práticas Implementadas

✅ Type-safe com TypeScript  
✅ Componentes pequenos e reutilizáveis  
✅ Separação de concerns (hooks, componentes, API)  
✅ Validação de entrada robusta  
✅ Error handling apropriado  
✅ Performance otimizada (React.useMemo, React.useCallback)  
✅ Acessibilidade básica (labels, ARIA)  
✅ Código limpo e bem documentado  

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona em:
- Desktop (1024px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

Todos os componentes utilizam Tailwind CSS com breakpoints adequados.

## 🐛 Tratamento de Erros

- Mensagens de erro amigáveis ao usuário
- Retry automático em caso de falhas de rede
- Validação de formulário com feedback imediato
- Estados de carregamento visuais

## 📈 Possíveis Melhorias Futuras

- 📊 Gráficos e relatórios com Chart.js/Recharts
- 🏦 Importação de transações (CSV/Excel)
- 👤 Autenticação e sincronização na nuvem
- 🌙 Dark mode completo
- 📱 App móvel com React Native
- 💾 Persistência local com IndexedDB
- 📧 Exportação de relatórios por email
- 🔔 Notificações de orçamento

## 🤝 Contribuindo

Sinta-se livre para abrir issues e pull requests!

## 📄 Licença

MIT License - sinta-se livre para usar este projeto como base para seu portfólio.

## 👨‍💻 Desenvolvedor

Desenvolvido com ❤️ como projeto de portfólio

---

**Dicas para Portfólio:**

Este projeto demonstra:
- Arquitetura em camadas bem organizada
- Uso profissional de TypeScript
- Components React modernos com Hooks
- Gerenciamento de estado avançado
- Validação e tratamento de erros
- Design responsivo e acessível
- Integração com API REST
- Boas práticas de desenvolvimento

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
