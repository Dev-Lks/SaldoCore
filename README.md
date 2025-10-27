# 💰 Contas.cc - Gerenciador de Finanças Pessoais

Um projeto full-stack de portfólio para gerenciamento de finanças pessoais, desenvolvido com foco no aprendizado de **Spring Boot** (back-end) e integração com **React/TypeScript** (front-end).

## 🎯 Objetivo do Projeto

Este projeto foi criado exclusivamente para **portfólio pessoal**, com o objetivo principal de aprender e demonstrar habilidades em **Spring Boot** e integração full-stack. O front-end em React serve como interface para consumir a API desenvolvida no back-end, permitindo praticar conceitos como REST APIs, validação, persistência de dados e arquitetura em camadas.

## 🏗️ Arquitetura

### Back-end (Spring Boot)
- Localizado em `api-contas/`
- API REST para gerenciamento de transações
- Persistência com JPA/Hibernate
- Validação e tratamento de erros

### Front-end (React + TypeScript)
- Localizado em `contascc/`
- Interface moderna com Tailwind CSS
- Consumo da API via Axios
- Gerenciamento de estado com hooks customizados

## 🚀 Quick Start

### Pré-requisitos
- Java 17+ (para Spring Boot)
- Node.js 18+ e pnpm (para React)
- PostgreSQL/MySQL (ou H2 para desenvolvimento)

### Instalação e Execução

1. **Clone o repositório**
   ```bash
   git clone <seu-repo>
   cd contas.cc
   ```

2. **Back-end (Spring Boot)**
   ```bash
   cd api-contas
   ./mvnw spring-boot:run  # ou mvn spring-boot:run
   # API rodará em http://localhost:8080
   ```

3. **Front-end (React)**
   ```bash
   cd contascc
   pnpm install
   pnpm run dev
   # App rodará em http://localhost:5173
   ```

## 📁 Estrutura do Projeto

```
contas.cc/
├── api-contas/          # Back-end Spring Boot
│   ├── src/
│   ├── pom.xml
│   └── ...
├── contascc/            # Front-end React/TypeScript
│   ├── src/
│   ├── package.json
│   └── ...
├── .gitignore
└── README.md
```

## 🔧 Tecnologias Utilizadas

### Back-end
- **Spring Boot** - Framework principal
- **Spring Data JPA** - Persistência
- **Spring Validation** - Validação de dados
- **H2/PostgreSQL** - Banco de dados

### Front-end
- **React 19** - Framework UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **React Hook Form + Zod** - Validação de formulários
- **Axios** - Cliente HTTP

## 🎓 Aprendizado com Spring Boot

Este projeto focou nos seguintes conceitos do Spring Boot:
- Configuração de projeto com Spring Initializr
- Criação de entidades JPA e repositórios
- Desenvolvimento de controllers REST
- Validação de entrada com Bean Validation
- Tratamento de exceções globais
- Configuração de CORS para integração com front-end
- Testes unitários e de integração

## 📊 Funcionalidades

- ✅ CRUD completo de transações
- 💰 Resumo financeiro (receitas/despesas/saldo)
- 🔍 Filtros por data, categoria e tipo
- 📱 Interface responsiva
- �� Sistema de notificações (toast)

## 🤝 Contribuindo

Este é um projeto pessoal de portfólio. Sinta-se livre para usar como referência!

## 📄 Licença

MIT License

---

**Desenvolvido com ❤️ para demonstrar aprendizado em Spring Boot e desenvolvimento full-stack.**
