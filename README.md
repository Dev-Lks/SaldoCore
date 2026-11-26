# Contas.cc — API Financeira em Java + Spring Boot

Gerenciador de finanças pessoais com **API REST em Java 21 + Spring Boot 3.5**, persistência com **Spring Data JPA + Flyway**, suporte a **PostgreSQL** e **H2**, validação com **Bean Validation**, documentação **OpenAPI/Swagger** e testes unitários e de integração (**JUnit 5, Mockito e MockMvc**).

## Stack Back-end (`api-contas/`)

- **Java 21 (LTS)** & **Spring Boot 3.5.7**
- **Spring Web** + **Jakarta Bean Validation** + `@RestControllerAdvice` padronizado
- **Spring Data JPA** + **Flyway Migrations** (`V1__create_transactions_table.sql`)
- **PostgreSQL 16** (perfil `postgres` / Docker Compose) & **H2** (modo local padrão/testes)
- **Springdoc OpenAPI / Swagger UI** (`/swagger-ui.html`)
- **JUnit 5 + Mockito + MockMvc** + **GitHub Actions CI**

## Principais Endpoints

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/transactions` | Lista transações com filtros opcionais (`type`, `category`, `startDate`, `endDate`) |
| `GET` | `/api/transactions/paged` | Listagem paginada e ordenada (`page`, `size`, `sort`) |
| `GET` | `/api/transactions/{id}` | Busca transação por ID |
| `GET` | `/api/transactions/summary` | Resumo financeiro (`totalIncome`, `totalExpense`, `balance`, `byCategory`) |
| `POST` | `/api/transactions` ou `/api/transactions/create` | Cria transação com validação de entrada |
| `PUT` | `/api/transactions/{id}` | Atualiza transação existente |
| `DELETE` | `/api/transactions/{id}` | Remove transação por ID |

## Como Rodar

### Com Docker Compose (API + PostgreSQL 16)
```bash
docker compose up --build
```
Acesse o Swagger UI em `http://localhost:8080/swagger-ui.html`.

### Localmente com Maven Wrapper (H2 em memória)
```bash
cd api-contas
./mvnw spring-boot:run
```

### Executar Testes
```bash
cd api-contas
./mvnw test
```

## Front-end (`contascc/`)
Interface em **React 19 + TypeScript + Tailwind CSS + Axios** consumindo a API REST.
```bash
cd contascc
pnpm install
pnpm dev
```
