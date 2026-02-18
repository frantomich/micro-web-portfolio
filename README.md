# micro-web-portfolio
Aplicação web de gestão de carteira de investimentos construída com arquitetura de microsserviços. Permite ao usuário cadastrar, visualizar, editar e remover ativos financeiros de diferentes categorias, além de exibir um resumo consolidado da carteira.

---

## Sumário

- [Visão Geral](#visão-geral)
- [Arquitetura](#arquitetura)
- [Tecnologias](#tecnologias)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Pré-requisitos](#pré-requisitos)
- [Como Executar](#como-executar)
  - [1. Banco de Dados (Docker)](#1-banco-de-dados-docker)
  - [2. Name Server (Eureka)](#2-name-server-eureka)
  - [3. Investments Service](#3-investments-service)
  - [4. Gateway](#4-gateway)
  - [5. Frontend](#5-frontend)
- [Endpoints da API](#endpoints-da-api)
- [Tipos de Investimento](#tipos-de-investimento)
- [Variáveis de Ambiente / Configurações](#variáveis-de-ambiente--configurações)

---

## Visão Geral

O **micro-web-portfolio** é uma SPA (Single Page Application) integrada a um backend composto por microsserviços Spring Boot. O usuário pode gerenciar sua carteira de investimentos registrando ativos (ações, criptoativos, fundos, renda fixa, etc.) e acompanhando o total investido por categoria em um painel visual.

---

## Arquitetura

```
Usuário
  │
  ▼
Frontend (React) ──── HTTP ────► Gateway (porta 8080)
                                      │
                    ┌─────────────────┴──────────────────┐
                    │                                     │
                    ▼                                     ▼
          investments-service                    (outros serviços futuros)
             (porta 5000)
                    │
                    ▼
             PostgreSQL 17
           (db-investments)
                    
Name Server / Eureka (porta 8761)  ◄── registros de todos os serviços
```

- O **frontend** se comunica exclusivamente com o **Gateway** (`http://localhost:8080`).
- O **Gateway** resolve o serviço de destino via **Eureka** (load balancer interno `lb://investments-service`).
- O **Name Server** (Netflix Eureka) centraliza o registro e a descoberta de serviços.

---

## Tecnologias

### Backend
| Camada | Tecnologia |
|---|---|
| Linguagem | Java 17 |
| Framework | Spring Boot 4.0.2 |
| API REST | Spring Web MVC |
| Persistência | Spring Data JPA + Hibernate |
| Banco de dados | PostgreSQL 17 |
| Service Discovery | Spring Cloud Netflix Eureka |
| API Gateway | Spring Cloud Gateway |
| Utilitários | Lombok |
| Build | Maven |

### Frontend
| Camada | Tecnologia |
|---|---|
| Linguagem | TypeScript 5.9 |
| Framework | React 19 |
| Bundler | Vite 7 |
| Estilização | Tailwind CSS 4 |
| Componentes | Radix UI + shadcn/ui |
| Gráficos | Recharts |
| Roteamento | React Router Dom 7 |
| HTTP Client | Axios |
| Datas | date-fns + react-day-picker |
| Notificações | Sonner |

### Infraestrutura
| Camada | Tecnologia |
|---|---|
| Contêiner | Docker + Docker Compose |
| Banco de dados | PostgreSQL 17.6 (imagem oficial) |

---

## Estrutura do Projeto

```
micro-web-portfolio/
├── backend/
│   ├── gateway/                  # API Gateway (Spring Cloud Gateway) — porta 8080
│   ├── investments-service/      # Microsserviço de investimentos — porta 5000
│   └── name-server/              # Service Discovery (Eureka Server) — porta 8761
├── frontend/                     # SPA React + TypeScript
│   └── src/
│       ├── components/           # Componentes reutilizáveis (Header, Card, Chart, etc.)
│       ├── dialogs/              # Modais de criação, edição, exclusão e gráfico
│       ├── pages/home/           # Página principal da carteira
│       ├── services/api.ts       # Cliente HTTP (Axios) apontando para o Gateway
│       └── types/                # Tipagens TypeScript (Investment, Summary, etc.)
└── infra/
    ├── database/
    │   └── create-database-investments.sql   # Script de inicialização do banco
    └── docker/
        └── docker-compose-dev.yml            # Sobe o PostgreSQL para desenvolvimento
```

---

## Pré-requisitos

- **Docker** e **Docker Compose**
- **Java 17+** e **Maven 3.9+**
- **Node.js 20+** e **npm 10+**

---

## Como Executar

### 1. Banco de Dados (Docker)

```bash
cd infra/docker
docker compose -f docker-compose-dev.yml up -d
```

Isso sobe um container PostgreSQL 17.6 na porta `5432` e executa automaticamente o script `create-database-investments.sql`, criando o banco `db-investments` e o usuário `user-investments`.

---

### 2. Name Server (Eureka)

```bash
cd backend/name-server
./mvnw spring-boot:run
```

Acesse o painel do Eureka em: [http://localhost:8761](http://localhost:8761)

---

### 3. Investments Service

```bash
cd backend/investments-service
./mvnw spring-boot:run
```

O serviço sobe na porta `5000` e se registra automaticamente no Eureka.

---

### 4. Gateway

```bash
cd backend/gateway
./mvnw spring-boot:run
```

O gateway sobe na porta `8080`, descobre o `investments-service` via Eureka e roteia as requisições.

---

### 5. Frontend

```bash
cd frontend
npm install
npm run dev
```

Acesse a aplicação em: [http://localhost:5173](http://localhost:5173)

> O frontend também é acessível via gateway em [http://localhost:8080](http://localhost:8080).

---

## Endpoints da API

Todos os endpoints são acessíveis pelo gateway em `http://localhost:8080/investments`.

| Método | Endpoint | Descrição |
|---|---|---|
| `POST` | `/investments` | Cadastrar novo investimento |
| `GET` | `/investments` | Listar todos os investimentos |
| `GET` | `/investments/{id}` | Buscar investimento por UUID |
| `GET` | `/investments?symbol={symbol}` | Buscar investimento por símbolo (ticker) |
| `GET` | `/investments?type={type}` | Listar investimentos por tipo |
| `GET` | `/investments/by_quantity/less_than/{limit}` | Listar com quantidade menor que o limite |
| `GET` | `/investments/by_quantity/greater_than/{limit}` | Listar com quantidade maior que o limite |
| `GET` | `/investments/by_purchase_price/less_than/{limit}` | Listar com preço de compra menor que o limite |
| `GET` | `/investments/by_purchase_price/greater_than/{limit}` | Listar com preço de compra maior que o limite |
| `PUT` | `/investments` | Atualizar investimento existente |
| `DELETE` | `/investments/{id}` | Remover investimento por UUID |
| `GET` | `/investments/summary` | Resumo da carteira (total investido, contagem e distribuição por tipo) |

### Exemplo de payload — Investimento

```json
{
  "type": "ACAO",
  "symbol": "PETR4",
  "quantity": 100,
  "purchasePrice": 38.50,
  "purchaseDate": "2024-01-15"
}
```

### Exemplo de resposta — Resumo (`/investments/summary`)

```json
{
  "totalInvested": 12500.00,
  "assetCount": 8,
  "totalByType": {
    "ACAO": 7000.00,
    "CRIPTO": 3000.00,
    "FIXA": 2500.00
  }
}
```

---

## Tipos de Investimento

| Enum | Descrição |
|---|---|
| `ACAO` | Ação |
| `CRIPTO` | Criptoativo |
| `FUNDO` | Fundo de Investimento |
| `FIXA` | Renda Fixa |
| `OUTRO` | Outro |

---

## Variáveis de Ambiente / Configurações

### `investments-service` — `application.properties`

| Propriedade | Valor padrão | Descrição |
|---|---|---|
| `server.port` | `5000` | Porta do serviço |
| `spring.datasource.url` | `jdbc:postgresql://localhost:5432/db-investments` | URL do banco |
| `spring.datasource.username` | `user-investments` | Usuário do banco |
| `spring.datasource.password` | `bazinga123` | Senha do banco |
| `spring.jpa.hibernate.ddl-auto` | `update` | Política de DDL |

### `gateway` — `application.properties`

| Propriedade | Valor padrão | Descrição |
|---|---|---|
| `server.port` | `8080` | Porta do gateway |
| `eureka.client.service-url.defaultZone` | `http://localhost:8761/eureka` | Endereço do Eureka |

### `name-server` — `application.properties`

| Propriedade | Valor padrão | Descrição |
|---|---|---|
| `server.port` | `8761` | Porta do Eureka Server |

---

## Licença

Consulte o arquivo [LICENSE](LICENSE) para mais informações.