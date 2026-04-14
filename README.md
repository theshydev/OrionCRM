# Orion CRM

[![Monorepo](https://img.shields.io/badge/Monorepo-pnpm%20workspace-orange)](https://pnpm.io/workspaces)
[![Turborepo](https://img.shields.io/badge/Build-Turborepo-ef4444)](https://turbo.build/repo/docs)
[![Next.js](https://img.shields.io/badge/Web-Next.js%2014-000000)](https://nextjs.org/docs)
[![Fastify](https://img.shields.io/badge/API-Fastify-202020)](https://fastify.dev/docs/latest/)
[![Prisma](https://img.shields.io/badge/ORM-Prisma-2D3748)](https://www.prisma.io/docs)
[![Node](https://img.shields.io/badge/Node-%3E%3D18-339933)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-%3E%3D8-f69220)](https://pnpm.io/)

A modern, production-ready Customer Relationship Management (CRM) platform built with industry best practices. This monorepo includes a React-based frontend, a TypeScript API backend, and shared utilities for managing sales leads, opportunities, and customer interactions.

## Features

- **Lead Management** - Track and manage sales leads through the pipeline
- **Opportunity Tracking** - Monitor deals and their value throughout stages
- **Sales Pipeline** - Visualize opportunities across pipeline stages
- **Activity Logging** - Record and track all customer interactions
- **Responsive UI** - Dark mode dashboard with modern design
- **Type-Safe API** - Full TypeScript support across backend and frontend
- **Structured Error Handling** - Consistent API error responses
- **Input Validation** - Server-side validation of all requests

## Tech Stack

### Frontend (apps/web)

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom dark theme
- **Language**: TypeScript
- **UI Components**: Lucide React icons, custom components
- **State Management**: React hooks

### Backend (apps/api)

- **Framework**: Fastify (high-performance Node.js server)
- **ORM**: Prisma (type-safe database access)
- **Database**: PostgreSQL
- **Language**: TypeScript
- **Validation**: Custom schema validation
- **Error Handling**: Structured error responses

### Infrastructure

- **Package Manager**: pnpm (fast, disk-space efficient)
- **Build System**: Turborepo (monorepo management)
- **Containerization**: Docker & Docker Compose
- **Code Quality**: ESLint, Prettier

## Project Structure

```
orion-crm/
├── apps/
│   ├── api/                    # Fastify backend with Prisma ORM
│   │   ├── src/
│   │   │   ├── routes/        # API route handlers
│   │   │   ├── types/         # TypeScript type definitions
│   │   │   ├── utils/         # Validation and error utilities
│   │   │   ├── config/        # Configuration and environment
│   │   │   └── index.ts       # Server entry point
│   │   ├── prisma/
│   │   │   └── schema.prisma  # Database schema
│   │   └── package.json
│   │
│   └── web/                    # Next.js frontend application
│       ├── src/
│       │   ├── app/           # App Router pages
│       │   ├── components/    # Reusable React components
│       │   └── globals.css    # Global styles
│       ├── public/            # Static assets
│       └── package.json
│
├── packages/
│   └── shared/                 # Shared TypeScript types and utilities
│
├── docker-compose.yml         # Development docker setup
├── turbo.json                 # Turborepo configuration
├── pnpm-workspace.yaml        # pnpm workspace configuration
├── .eslintrc.json             # ESLint configuration
├── .prettierrc                # Code formatting rules
└── package.json               # Root workspace package
```

## Getting Started

### Prerequisites

- **Node.js**: 18.0.0 or higher
- **pnpm**: 8.0.0 or higher (install: `npm install -g pnpm`)
- **Docker & Docker Compose**: For running PostgreSQL and Redis

### Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd orion-crm
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Set up environment variables**

   ```bash
   # Copy example files
   cp apps/api/.env.example apps/api/.env
   cp apps/web/.env.example apps/web/.env.local

   # Edit .env files with your configuration
   ```

4. **Start Docker services** (PostgreSQL)

   ```bash
   docker-compose up -d
   ```

5. **Initialize the database**

   ```bash
   cd apps/api
   pnpm db:generate
   pnpm db:push
   cd ../..
   ```

6. **Start development servers**

   ```bash
   pnpm dev
   ```

   The application will be available at:
   - **Web**: https://orion-crm-web.vercel.app
   - **API**: https://orioncrm-ec0i.onrender.com

## Development

### Available Scripts

#### Root workspace commands

- `pnpm dev` - Start all apps in development mode with hot reload
- `pnpm build` - Build all apps for production
- `pnpm lint` - Run ESLint across all apps
- `pnpm typecheck` - Type check all apps with TypeScript
- `pnpm clean` - Clean build artifacts and cache

#### API-specific commands (from apps/api)

```bash
cd apps/api

# Database management
pnpm db:generate    # Generate Prisma client
pnpm db:push        # Push schema changes to database
pnpm db:migrate     # Create and run migrations
pnpm db:studio      # Open Prisma Studio (visual database explorer)

# Development
pnpm dev            # Start API server in development mode
pnpm build          # Build for production
pnpm typecheck      # Type check TypeScript
```

#### Web-specific commands (from apps/web)

```bash
cd apps/web

# Development
pnpm dev            # Start Next.js dev server
pnpm build          # Build for production
pnpm start          # Start production server
pnpm lint           # Run Next.js linter
pnpm typecheck      # Type check TypeScript
```

### Code Quality

Run linting and formatting:

```bash
# Check code with ESLint
pnpm lint

# Format code with Prettier
pnpm format

# Type check all apps
pnpm typecheck
```

## Documentation

- `docs/api.md` - API reference
- `docs/architecture.md` - Architecture overview

## API Documentation

### Base URL

```
http://localhost:3001
```

### Health Check

**GET** `/health` - Server health check

```bash
curl http://localhost:3001/health
```

### Leads Endpoints

- `GET /api/leads` - Get all leads
- `POST /api/leads` - Create a new lead
- `GET /api/leads/:id` - Get a specific lead
- `PATCH /api/leads/:id` - Update a lead
- `DELETE /api/leads/:id` - Delete a lead

Example request:

```bash
curl -X POST http://localhost:3001/api/leads \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1-555-1234",
    "source": "Website"
  }'
```

## Database Schema

The application uses PostgreSQL with Prisma ORM. Key entities:

- **Lead** - Prospective customers
- **Contact** - Individual people at companies
- **Company** - Organizations
- **Opportunity** - Sales deals/opportunities
- **PipelineStage** - Sales pipeline stages
- **Interaction** - Calls, emails, meetings, notes

See `apps/api/prisma/schema.prisma` for the complete schema.

## Environment Variables

### API (.env)

```env
NODE_ENV=development           # development, production
PORT=3001                      # Server port
HOST=0.0.0.0                   # Server host
DATABASE_URL=                  # PostgreSQL connection string
CORS_ORIGIN=http://localhost:3000  # Allowed CORS origins
LOG_LEVEL=info                 # Logging level
```

### Web (.env.local)

```env
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3001  # API endpoint URL
```

## Docker Setup

The `docker-compose.yml` includes:

- **PostgreSQL** - Primary database (port 5432)
- **PgAdmin** - Database administration tool (port 5050)

Start services:

```bash
docker-compose up -d
```

View logs:

```bash
docker-compose logs -f
```

Stop services:

```bash
docker-compose down
```

## Deployment

### Building for Production

```bash
pnpm build
```

### Docker Build

Build a production Docker image:

```bash
docker build -f Dockerfile -t orion-crm:latest .
```

## Contributing

This project follows best practices for professional TypeScript development:

- **Type Safety**: Full TypeScript across the stack
- **Error Handling**: Structured, consistent error responses
- **Code Quality**: ESLint and Prettier for code consistency
- **Validation**: Input validation on all API endpoints
- **Logging**: Structured logging for debugging

## Support

For issues or questions, please open an issue in the repository.
```

## Database Schema

The Prisma schema includes the following models:

- **Lead**: Sales leads with status tracking
- **Contact**: Customer contacts
- **Company**: Company/organization information
- **Opportunity**: Sales opportunities with pipeline tracking
- **PipelineStage**: Customizable pipeline stages
- **Interaction**: Activity tracking (emails, calls, meetings, notes)
- **AutomationRule**: Workflow automation rules

## Architecture

### Monorepo Structure

This project uses pnpm workspaces and Turborepo for efficient monorepo management:

- **Shared packages**: Common types and utilities in `packages/shared`
- **Independent apps**: Web and API in `apps/` directory
- **Optimized builds**: Turborepo caches and parallelizes builds
- **Type safety**: Shared TypeScript types ensure consistency

### API Endpoints

- `GET /health` - Health check
- `GET/POST /api/leads` - Manage leads
- `GET/POST /api/contacts` - Manage contacts
- `GET/POST /api/companies` - Manage companies
- `GET/POST /api/opportunities` - Manage opportunities
- `GET /api/pipeline-stages` - Get pipeline stages
- `GET/POST /api/interactions` - Manage interactions
- `GET /api/automation-rules` - Get automation rules

## Docker Services

- **PostgreSQL**: Port 5432
  - User: `orion`
  - Password: `orion_password`
  - Database: `orion_crm`
  
- **Redis**: Port 6379

### Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Reset data
docker-compose down -v
```

