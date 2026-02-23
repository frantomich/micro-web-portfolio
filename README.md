# Micro Web Portfolio

Aplicação web baseada em **microsserviços** para gerenciamento de uma carteira de investimentos pessoal. Desenvolvida como trabalho acadêmico para a disciplina de **Sistemas Web II (CSI607)** da UFOP.

---

## Sumário

- [Visão Geral](#visão-geral)
- [Arquitetura](#arquitetura)
- [Tecnologias](#tecnologias)
- [Serviços](#serviços)
  - [Name Server (Eureka)](#name-server-eureka)
  - [Gateway](#gateway)
  - [Investments Service](#investments-service)
  - [Frontend](#frontend)
  - [Banco de Dados](#banco-de-dados)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [API Reference](#api-reference)
- [Como Executar](#como-executar)

---

## Visão Geral

O **Micro Web Portfolio** permite ao usuário registrar, visualizar, editar e remover ativos da sua carteira de investimentos. A aplicação oferece:

- Cadastro de investimentos com tipo, símbolo, quantidade, preço de compra e data de compra
- Resumo do portfólio: total investido, contagem de ativos e distribuição por tipo
- Visualização gráfica do portfólio (gráfico de barras por tipo de ativo)
- Filtros de busca por tipo, símbolo, quantidade e preço

Os tipos de investimento suportados são:

| Código       | Descrição              |
|--------------|------------------------|
| `ACAO`       | Ação                   |
| `CRIPTO`     | Criptoativo            |
| `FUNDO`      | Fundo de Investimento  |
| `FIXA`       | Renda Fixa             |
| `COMMODITY`  | Commodity              |
| `ETF`        | ETF                    |
| `OUTRO`      | Outro                  |

---

## Arquitetura

```
                         ┌─────────────────────────────────────┐
                         │             name-server             │
                         │       Eureka Service Registry       │
                         │                :8761                │
                         └──────────────────┬──────────────────┘
(usuário)                                   │ registro/descoberta
    │              ┌────────────────────────┼───────────────────────┐
    │              │                        │                       │
    │     ┌────────┴────────┐    ┌──────────┴───────────┐   ┌───────┴──────┐
    │     │     gateway     │    │  investments-service │   │   frontend   │
    └────▶│  Spring Gateway │───▶│   Spring Boot REST   │   │  React/Vite  │
          │      :8080      │    │        :5000         │   │     :80      │
          └────┬────────────┘    └──────────┬───────────┘   └───┬──────────┘
               │        ▲                   │                   │     ▲
               │        │                   ▼                   │     │
               │        │           ┌────────────────┐          │     │
               │   HTTP requests    │   PostgreSQL   │          │     │
               │   do frontend      │     :5432      │          │     │
               │        │           └────────────────┘          │     │
               │        │                                       │     │
               │        └───────────────────────────────────────┘     │
               │                                                      │
               └────────────── usuário é redirecionado ───────────────┘
```

O **Gateway** atua como ponto único de entrada para o frontend: requisições para `/investments/**` são roteadas via *load balancer* (Eureka) para o `investments-service`; demais rotas são encaminhadas para o `frontend`.

---

## Tecnologias

### Backend
| Tecnologia             | Versão    | Uso                                      |
|------------------------|-----------|------------------------------------------|
| Java                   | 17        | Linguagem principal                      |
| Spring Boot            | 4.0.2     | Framework base dos serviços              |
| Spring Cloud           | 2025.1.0  | Gateway e Eureka (Service Discovery)     |
| Spring Data JPA        | —         | Persistência e ORM                       |
| PostgreSQL             | 17.6         | Banco de dados relacional                |
| Lombok                 | —         | Redução de boilerplate                   |
| Maven                  | —         | Gerenciamento de dependências e build    |

### Frontend
| Tecnologia       | Versão   | Uso                              |
|------------------|----------|----------------------------------|
| React            | 19       | UI declarativa                   |
| TypeScript       | 5.9      | Tipagem estática                 |
| Vite             | 7        | Bundler e servidor de dev        |
| Tailwind CSS     | 4        | Estilização utilitária           |
| shadcn/ui        | —        | Componentes de UI acessíveis     |
| Radix UI         | —        | Primitivos de UI headless        |
| Axios            | —        | Cliente HTTP                     |
| Recharts         | —        | Gráficos e visualizações         |
| React Router DOM | 7        | Roteamento SPA                   |
| React Day Picker | —        | Seletor de datas                 |
| date-fns         | —        | Utilitário de datas              |
| Sonner           | —        | Notificações toast               |
| Lucide React     | —        | Ícones                           |

### Infraestrutura
| Tecnologia    | Uso                                     |
|---------------|-----------------------------------------|
| Docker        | Containerização de cada serviço         |
| Docker Compose| Orquestração local de todos os serviços |
| Nginx         | Servidor estático para o frontend       |

---

## Serviços

### Name Server (Eureka)

Servidor de descoberta de serviços baseado no **Netflix Eureka**. Todos os microsserviços se registram nele ao subir.

- **Porta:** `8761`
- **Painel Eureka:** `http://localhost:8761`

### Gateway

Proxy reverso e roteador de requisições baseado no **Spring Cloud Gateway**.

- **Porta:** `8080`
- **Rotas configuradas:**
  - `/investments/**` → `investments-service` (via load balancer Eureka)
  - `/**` → `frontend`

### Investments Service

API REST responsável por todo o ciclo de vida dos investimentos.

- **Porta:** `5000`
- **Banco de dados:** PostgreSQL (`db-investments`)
- **Pacote base:** `br.edu.ufop.web.investments`

#### Camadas

```
controllers/   → Endpoints REST (InvestmentController)
services/      → Lógica de negócio (InvestmentService)
domains/       → Modelo de domínio + casos de uso (InvestmentUseCase)
entities/      → Entidade JPA mapeada para tb_investments
repositories/  → Spring Data JPA Repository
dtos/          → Records de transferência (InvestmentDTO, SummaryDTO)
converters/    → Conversão entre camadas (InvestmentConverter)
enums/         → Tipos de investimento (InvestmentTypeEnum)
```

### Frontend

SPA desenvolvida em **React + TypeScript + Vite**, servida pelo **Nginx** em produção.

- **Porta:** `80`
- **Comunicação com o backend:** via Gateway em `http://localhost:8080`

#### Telas e Componentes

| Componente / Tela              | Descrição                                                             |
|-------------------------------|-----------------------------------------------------------------------|
| `AppHome`                     | Página principal com lista de investimentos e resumo do portfólio     |
| `GlobalHeader`                | Cabeçalho com total investido e contagem de ativos                    |
| `InvestmentCard`              | Card individual de cada investimento                                  |
| `ActionMenu`                  | Menu flutuante com ações (criar, visualizar gráfico)                  |
| `ChartBar`                    | Gráfico de barras de distribuição por tipo (Recharts)                 |
| `DatePickerInput`             | Input de seleção de data com React Day Picker                         |
| `CreateInvestmentDialog`      | Dialog de criação de novo investimento                                |
| `UpdateInvestmentDialog`      | Dialog de edição de investimento existente                            |
| `DeleteInvestimentDialog`     | Dialog de confirmação de exclusão                                     |
| `InvestmentsChartDialog`      | Dialog com visualização gráfica do portfólio                          |

### Banco de Dados

PostgreSQL com o seguinte setup inicial:

```sql
CREATE USER "user-investments" WITH PASSWORD 'bazinga123';
CREATE DATABASE "db-investments" OWNER "user-investments";
```

A tabela `tb_investments` é gerenciada automaticamente pelo **Hibernate** (`ddl-auto=update`), com os campos:

| Campo           | Tipo          | Descrição                          |
|-----------------|---------------|------------------------------------|
| `id`            | UUID (PK)     | Identificador único (auto-gerado)  |
| `type`          | Enum          | Tipo do investimento               |
| `symbol`        | String        | Símbolo/ticker do ativo (único)    |
| `quantity`      | Long          | Quantidade de unidades             |
| `purchasePrice` | BigDecimal    | Preço de compra                    |
| `purchaseDate`  | LocalDate     | Data da compra                     |
| `createdAt`     | LocalDateTime | Data de criação do registro        |
| `updatedAt`     | LocalDateTime | Data da última atualização         |

---

## Estrutura do Projeto

```
micro-web-portfolio/
├── docker-compose.yml
├── database/
│   ├── dockerfile
│   └── create-database-investments.sql
├── backend/
│   ├── name-server/        # Eureka Service Registry
│   ├── gateway/            # Spring Cloud Gateway
│   └── investments-service/ # API REST de investimentos
└── frontend/               # React + Vite SPA
    ├── nginx/
    │   └── nginx.conf
    └── src/
        ├── components/     # Componentes reutilizáveis
        ├── dialogs/        # Modais de CRUD
        ├── pages/          # Páginas da aplicação
        ├── services/       # Configuração do Axios
        └── types/          # Interfaces TypeScript
```

---

## API Reference

Todos os endpoints são acessíveis via Gateway em `http://localhost:8080/investments`.

### Investimentos

| Método   | Endpoint                                    | Descrição                                  |
|----------|---------------------------------------------|--------------------------------------------|
| `POST`   | `/investments`                              | Cria um novo investimento                  |
| `GET`    | `/investments`                              | Lista todos os investimentos               |
| `GET`    | `/investments/{id}`                         | Busca investimento por ID (UUID)           |
| `GET`    | `/investments?symbol={symbol}`              | Busca investimento por símbolo             |
| `GET`    | `/investments?type={type}`                  | Lista investimentos por tipo               |
| `GET`    | `/investments/by_quantity/less_than/{n}`    | Lista investimentos com quantidade < n     |
| `GET`    | `/investments/by_quantity/greater_than/{n}` | Lista investimentos com quantidade > n     |
| `GET`    | `/investments/by_purchase_price/less_than/{v}`    | Lista por preço de compra < v       |
| `GET`    | `/investments/by_purchase_price/greater_than/{v}` | Lista por preço de compra > v       |
| `PUT`    | `/investments`                              | Atualiza um investimento existente         |
| `DELETE` | `/investments/{id}`                         | Remove um investimento por ID              |
| `GET`    | `/investments/types`                      | Retorna os tipos de investimentos permitidos                |
| `GET`    | `/investments/summary`                      | Retorna resumo do portfólio                |

### Corpo da Requisição (InvestmentDTO)

```json
{
  "id": "uuid (opcional — obrigatório no PUT)",
  "type": "ACAO | CRIPTO | FUNDO | FIXA | COMMODITY | ETF | OUTRO",
  "symbol": "PETR4",
  "quantity": 100,
  "purchasePrice": 38.50,
  "purchaseDate": "2024-01-15"
}
```

### Resposta do Resumo (SummaryDTO)

```json
{
  "totalInvested": 5000.00,
  "totalByType": {
    "ACAO": 3000.00,
    "CRIPTO": 2000.00
  },
  "assetCount": 150
}
```

---

## Como Executar

### Pré-requisitos

- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/) instalados

### Produção (Docker Compose)

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd micro-web-portfolio

# Suba todos os serviços
docker compose up --build
```

Os serviços estarão disponíveis em:

| Serviço              | URL                         |
|---------------------|-----------------------------|
| Frontend             | http://localhost            |
| Gateway (API)        | http://localhost:8080        |
| Investments Service  | http://localhost:5000        |
| Eureka Dashboard     | http://localhost:8761        |
| PostgreSQL           | localhost:5432               |

> **Ordem de inicialização:** O `name-server` sobe primeiro; `gateway` e `investments-service` dependem dele; o `frontend` depende do `gateway`.

### Desenvolvimento Local (sem Docker)

#### Backend

```bash
# Em cada serviço, na ordem:
# 1. name-server
cd backend/name-server
./mvnw spring-boot:run

# 2. gateway
cd backend/gateway
./mvnw spring-boot:run

# 3. investments-service (requer PostgreSQL rodando)
cd backend/investments-service
./mvnw spring-boot:run
```

#### Frontend

```bash
cd frontend
npm install
npm run dev
# Acesse http://localhost:5173
```

> Certifique-se de que o Gateway esteja rodando em `http://localhost:8080` antes de iniciar o frontend em modo de desenvolvimento.

---

## Licença

Distribuído sob a [Academic Free License ("AFL") v. 3.0](LICENSE).

## ⚠️ AVISOS ⚠️

- Este projeto é para fins educacionais e de demonstração. Não deve ser usado em produção sem as devidas adaptações e auditorias de segurança.

- Este README foi gerado com a ajuda de uma IA e pode conter imprecisões. Verifique o código-fonte para detalhes específicos de implementação.

*Você foi avisado!*