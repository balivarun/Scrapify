# scraPy Project Structure

## Root Directory
```
scraPy_final_release/
├── README.md                    # Main project documentation
├── INFORMATION_NEEDED.md        # Additional project information
├── project-structure.md         # This file - project structure overview
├── backend/                     # FastAPI backend application
└── frontend/                    # Next.js frontend application
```

## Backend Structure (`/backend/`)
```
backend/
├── README.md                    # Backend-specific documentation
├── Procfile                     # Railway deployment configuration
├── railway.json                 # Railway service configuration
├── requirements.txt             # Python dependencies
├── runtime.txt                  # Python version specification
├── run.sh                       # Backend startup script
├── create_tables.py             # Database initialization script
├── create_test_key.py           # Test API key generation utility
├── test_errors.py               # Error handling tests
├── test_llm.py                  # LLM service tests
│
├── app/                         # Main application package
│   ├── main.py                  # FastAPI application entry point
│   ├── worker.py                # Background task worker
│   │
│   ├── api/                     # API layer
│   │   ├── deps.py              # Dependency injection
│   │   └── v1/                  # API version 1
│   │       ├── api.py           # API router configuration
│   │       └── endpoints/       # API endpoint modules
│   │           ├── api_keys.py  # API key management endpoints
│   │           ├── scrape.py    # Web scraping endpoints
│   │           ├── stats.py     # Statistics endpoints
│   │           └── webhooks.py  # Webhook endpoints
│   │
│   ├── core/                    # Core application components
│   │   ├── config.py            # Application configuration
│   │   ├── database.py          # Database connection and session management
│   │   ├── errors.py            # Custom exception classes
│   │   ├── logging.py           # Logging configuration
│   │   ├── ratelimit.py         # Rate limiting implementation
│   │   ├── redis.py             # Redis client configuration
│   │   └── security.py          # Security utilities
│   │
│   ├── models/                  # Database models (SQLAlchemy)
│   │   ├── api_key.py           # API key model
│   │   ├── job.py               # Scraping job model
│   │   └── webhook.py           # Webhook model
│   │
│   ├── schemas/                 # Pydantic schemas for API validation
│   │   └── job.py               # Job-related schemas
│   │
│   └── services/                # Business logic services
│       ├── llm.py               # Large Language Model integration
│       └── scraper.py           # Web scraping service
│
└── tests/                       # Test suite
    ├── test_advanced.py         # Advanced feature tests
    ├── test_api_key.py          # API key functionality tests
    ├── test_e2e_infrastructure.py # End-to-end infrastructure tests
    ├── test_production_api.py   # Production API tests
    └── test_stress.py           # Performance/stress tests
```

## Frontend Structure (`/frontend/`)
```
frontend/
├── README.md                    # Frontend-specific documentation
├── DEPLOYMENT.md                # Frontend deployment guide
├── package.json                 # Node.js dependencies and scripts
├── package-lock.json            # Locked dependency versions
├── next.config.ts               # Next.js configuration
├── next-env.d.ts                # Next.js TypeScript declarations
├── tsconfig.json                # TypeScript configuration
├── components.json              # shadcn/ui components configuration
├── eslint.config.mjs            # ESLint configuration
├── postcss.config.mjs           # PostCSS configuration
├── playwright.config.ts         # Playwright testing configuration
├── vercel.json                  # Vercel deployment configuration
│
├── public/                      # Static assets
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
│
├── src/                         # Source code
│   ├── middleware.ts            # Next.js middleware for auth/routing
│   │
│   ├── app/                     # Next.js App Router pages
│   │   ├── favicon.ico          # Site favicon
│   │   ├── globals.css          # Global styles
│   │   ├── layout.tsx           # Root layout component
│   │   ├── page.tsx             # Home page
│   │   │
│   │   ├── history/             # Scraping history page
│   │   │   └── page.tsx
│   │   │
│   │   ├── scrape/              # Scraping interface
│   │   │   ├── page.tsx         # Main scraping page
│   │   │   └── [id]/            # Individual scrape result page
│   │   │       └── page.tsx
│   │   │
│   │   ├── settings/            # User settings page
│   │   │   └── page.tsx
│   │   │
│   │   ├── sign-in/             # Authentication pages
│   │   │   └── [[...sign-in]]/
│   │   │       └── page.tsx
│   │   │
│   │   └── sign-up/
│   │       └── [[...sign-up]]/
│   │           └── page.tsx
│   │
│   ├── components/              # React components
│   │   ├── DashboardStats.tsx   # Dashboard statistics component
│   │   ├── error-boundary.tsx   # Error boundary wrapper
│   │   ├── providers.tsx        # Context providers setup
│   │   │
│   │   ├── results/             # Result display components
│   │   │   └── results-view.tsx
│   │   │
│   │   ├── scrape/              # Scraping interface components
│   │   │   └── scrape-form.tsx
│   │   │
│   │   ├── shared/              # Shared/common components
│   │   │   └── navbar.tsx
│   │   │
│   │   └── ui/                  # shadcn/ui component library
│   │       ├── avatar.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── form.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── scroll-area.tsx
│   │       ├── select.tsx
│   │       ├── sonner.tsx
│   │       ├── switch.tsx
│   │       ├── table.tsx
│   │       ├── tabs.tsx
│   │       └── textarea.tsx
│   │
│   ├── services/                # API service functions
│   │   ├── api-keys.ts          # API key management service
│   │   ├── scrape.ts            # Scraping service client
│   │   └── webhook.ts           # Webhook service client
│   │
│   └── types/                   # TypeScript type definitions
│       └── index.ts
│
└── tests/                       # Frontend tests
    └── e2e.spec.ts              # End-to-end tests with Playwright
```

## Key Technologies Used

### Backend
- **FastAPI**: Modern Python web framework for building APIs
- **SQLAlchemy**: SQL toolkit and Object-Relational Mapping (ORM)
- **PostgreSQL**: Primary database for data persistence
- **Redis**: Caching and session storage
- **Celery/Background Tasks**: Asynchronous task processing
- **Pydantic**: Data validation and serialization

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript development
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Modern component library
- **Clerk**: Authentication and user management
- **Playwright**: End-to-end testing framework

### Infrastructure
- **Railway**: Backend deployment platform
- **Vercel**: Frontend deployment platform
- **Docker**: Containerization (if applicable)

## API Architecture
- RESTful API design with versioning (`/api/v1/`)
- Rate limiting and security middleware
- Comprehensive error handling
- WebSocket support for real-time updates
- Background job processing for long-running scrape operations

## Authentication & Security
- Clerk-based authentication in frontend
- API key-based authentication for backend services
- Rate limiting per user/API key
- CORS configuration for cross-origin requests
- Input validation and sanitization