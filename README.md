# micro-web-portfolio

Aplicação web de gerenciamento de portfólio de investimentos, construída com arquitetura de microsserviços. Permite cadastrar, visualizar, editar e remover investimentos de diferentes categorias, além de exibir um resumo consolidado do portfólio com gráficos.

---

## Sumário

- [Visão Geral](#visão-geral)
- [Arquitetura](#arquitetura)
- [Tecnologias](#tecnologias)
- [Serviços](#serviços)
- [API REST](#api-rest)
- [Tipos de Investimento](#tipos-de-investimento)
- [Pré-requisitos](#pré-requisitos)
- [Como Executar](#como-executar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Licença](#licença)

---

## Visão Geral

O **micro-web-portfolio** é um sistema para controle de carteira de investimentos que possibilita:

- Cadastrar ativos com tipo, símbolo, quantidade, preço de compra e data de aquisição.
- Listar, editar e remover investimentos existentes.
- Filtrar investimentos por tipo, símbolo, quantidade ou preço.
- Visualizar um resumo com o total investido, a contagem de ativos e a distribuição por categoria em um gráfico de barras.

---

## Arquitetura

O sistema segue o padrão de microsserviços com os seguintes componentes:

```
Frontend (React)
      │
      ▼ HTTP :80
   [Nginx]
      │
      ▼ HTTP :8080
   [API Gateway]          ◄──── registra-se em ────►  [Eureka Server :8761]
      │                                                        ▲
      ▼ HTTP :5000                                             │
[investments-service]  ──── registra-se em ──────────────────►│
      │
      ▼
 [PostgreSQL :5432]
```

Todos os serviços compartilham a rede Docker interna `infra` e se comunicam por nome de container.

---

## Tecnologias

### Backend
| Tecnologia | Versão | Uso |
|---|---|---|
| Java | 17 | Linguagem principal |
| Spring Boot | 4.0.2 | Framework base |
| Spring Cloud | 2025.1.0 | Ecossistema de microsserviços |
| Spring Cloud Netflix Eureka | — | Service Discovery |
| Spring Cloud Gateway (WebFlux) | — | API Gateway |
| Spring Data JPA | — | Persistência |
| PostgreSQL | — | Banco de dados relacional |
| Lombok | — | Redução de boilerplate |

### Frontend
| Tecnologia | Versão | Uso |
|---|---|---|
| React | 19 | Biblioteca UI |
| TypeScript | 5.9 | Tipagem estática |
| Vite | 7 | Bundler |
| React Router | 7 | Roteamento SPA |
| Tailwind CSS | 4 | Estilização |
| shadcn/ui + Radix UI | — | Componentes acessíveis |
| Recharts | 2 | Gráficos |
| Axios | 1 | Cliente HTTP |
| date-fns | 4 | Manipulação de datas |
| Sonner | 2 | Notificações toast |

### Infraestrutura
| Tecnologia | Uso |
|---|---|
| Docker / Docker Compose | Containerização e orquestração |
| Nginx | Servidor de arquivos estáticos do frontend |

---

## Serviços

### `name-server` — Eureka Server
- **Porta:** `8761`
- Servidor de descoberta de serviços. Todos os microsserviços se registram nele, permitindo que o Gateway localize o `investments-service` pelo nome lógico.

### `gateway` — API Gateway
- **Porta:** `8080`
- Ponto único de entrada para o frontend. Roteia as requisições para o microsserviço correto com base na descoberta dinâmica via Eureka.

### `investments-service` — Serviço de Investimentos
- **Porta:** `5000`
- Responsável por toda a lógica de negócio do portfólio: criação, leitura, atualização, remoção e resumo de investimentos.
- Persiste dados no banco `db-investments` no PostgreSQL.

### `pgsql` — Banco de Dados
- **Porta:** `5432` (exposta para acesso externo)
- PostgreSQL com criação automática do banco `db-investments` e do usuário `user-investments`.

### `frontend` — Interface Web
- **Porta:** `80`
- Aplicação React compilada e servida pelo Nginx.
- Consome a API através do Gateway (`http://localhost:8080`).

---

## API REST

Todas as rotas são prefixadas com `/investments` e acessadas via Gateway em `http://localhost:8080`.

### Investimentos

| Método | Rota | Descrição |
|--------|------|-----------|
| `POST` | `/investments` | Cria um novo investimento |
| `GET` | `/investments` | Lista todos os investimentos |
| `GET` | `/investments/{id}` | Busca investimento por ID (UUID) |
| `GET` | `/investments?symbol={symbol}` | Busca investimento pelo símbolo do ativo |
| `GET` | `/investments?type={type}` | Filtra investimentos por tipo |
| `GET` | `/investments/by_quantity/less_than/{limit}` | Filtra por quantidade menor que o limite |
| `GET` | `/investments/by_quantity/greater_than/{limit}` | Filtra por quantidade maior que o limite |
| `GET` | `/investments/by_purchase_price/less_than/{limit}` | Filtra por preço de compra menor que o limite |
| `GET` | `/investments/by_purchase_price/greater_than/{limit}` | Filtra por preço de compra maior que o limite |
| `PUT` | `/investments` | Atualiza um investimento (requer `id` no corpo) |
| `DELETE` | `/investments/{id}` | Remove um investimento por ID |

### Resumo

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/investments/summary` | Retorna total investido, contagem de ativos e distribuição por tipo |

#### Exemplo de corpo para `POST` / `PUT`

```json
{
  "type": "ACAO",
  "symbol": "PETR4",
  "quantity": 100,
  "purchasePrice": 3850.00,
  "purchaseDate": "2024-03-15"
}
```

#### Exemplo de resposta de `/investments/summary`

```json
{
  "totalInvested": 12500.00,
  "totalByType": {
    "ACAO": 8000.00,
    "CRIPTO": 3000.00,
    "ETF": 1500.00
  },
  "assetCount": 250
}
```

---

## Tipos de Investimento

| Enum | Descrição |
|------|-----------|
| `ACAO` | Ação |
| `CRIPTO` | Criptoativo |
| `FUNDO` | Fundo de Investimento |
| `FIXA` | Renda Fixa |
| `COMMODITY` | Commodity |
| `ETF` | ETF |
| `OUTRO` | Outro |

---

## Pré-requisitos

- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/) instalados.

> Para desenvolvimento local sem Docker, são necessários adicionalmente: Java 17+, Maven 3.8+, Node.js 20+ e PostgreSQL 15+.

---

## Como Executar

### Com Docker (recomendado)

1. Clone o repositório:
   ```bash
   git clone <url-do-repositorio>
   cd micro-web-portfolio
   ```

2. Suba todos os serviços:
   ```bash
   docker compose up --build
   ```

3. Aguarde a inicialização completa. A ordem de dependência é:
   ```
   pgsql → name-server → gateway + investments-service → frontend
   ```

4. Acesse a aplicação:
   - **Frontend:** [http://localhost](http://localhost)
   - **Eureka Dashboard:** [http://localhost:8761](http://localhost:8761)
   - **API Gateway:** [http://localhost:8080](http://localhost:8080)

Para encerrar:
```bash
docker compose down
```

### Desenvolvimento Local (sem Docker)

1. Inicie o PostgreSQL e execute o script de criação do banco:
   ```bash
   psql -U postgres -f database/create-database-investments.sql
   ```

2. Inicie o `name-server`:
   ```bash
   cd backend/name-server
   ./mvnw spring-boot:run
   ```

3. Inicie o `gateway` e o `investments-service` (em terminais separados):
   ```bash
   cd backend/gateway && ./mvnw spring-boot:run
   cd backend/investments-service && ./mvnw spring-boot:run
   ```

4. Inicie o frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Acesse em [http://localhost:5173](http://localhost:5173).

---

## Estrutura do Projeto

```
micro-web-portfolio/
├── docker-compose.yml
├── database/
│   ├── dockerfile
│   └── create-database-investments.sql
├── backend/
│   ├── name-server/          # Eureka Server (service discovery)
│   ├── gateway/              # Spring Cloud Gateway
│   └── investments-service/  # Microsserviço de investimentos
│       └── src/main/java/.../investments/
│           ├── controllers/  # Camada REST
│           ├── services/     # Regras de negócio
│           ├── domains/      # Modelo de domínio + use cases
│           ├── entities/     # Entidades JPA
│           ├── repositories/ # Repositórios Spring Data
│           ├── dtos/         # Objetos de transferência de dados
│           ├── converters/   # Conversores entre camadas
│           └── enums/        # Tipos de investimento
└── frontend/
    ├── nginx/                # Configuração do Nginx
    └── src/
        ├── components/       # Componentes reutilizáveis (Header, Cards, Gráficos)
        ├── dialogs/          # Modais de criação, edição e exclusão
        ├── pages/home/       # Página principal do portfólio
        ├── services/         # Configuração do Axios
        └── types/            # Tipos TypeScript (Investment, Summary, etc.)
```

---

## Licença

Este projeto está licenciado sob os termos da [LICENSE](LICENSE).

## ⚠️ AVISOS ⚠️

- Este projeto é para fins educacionais e de demonstração. Não deve ser usado em produção sem as devidas adaptações e auditorias de segurança.

- Este README foi gerado com a ajuda de uma IA e pode conter imprecisões. Verifique o código-fonte para detalhes específicos de implementação.

*Você foi avisado!*