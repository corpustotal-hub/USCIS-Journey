# USCIS-Journey Workspace

Welcome to the **USCIS-Journey** workspace. This repository is configured as an enterprise-grade monorepo using **Turborepo** and **pnpm** workspaces, enforcing strict type-safety, robust envelope encryption, modular styling systems, and decoupled scaling interfaces.

---

## 🏗️ Project Architecture Overview

```text
USCIS-Journey/
├── apps/
│   ├── frontend/         # Next.js Web Portal (User, Family, & Attorney workflows)
│   ├── backend/          # NestJS Core API Engine (RBAC, Stripe billing, notifications)
│   ├── mobile/           # React Native Expo Mobile App
│   └── ai-service/       # FastAPI Python Service (document OCR & vector RAG workflows)
├── shared/
│   ├── db/               # Prisma database schema and Client client
│   ├── ui/               # Design System component library (TailwindCSS)
│   ├── types/            # Shared TypeScript domain types and request DTOs
│   ├── utils/            # Shared helper functions (AES-256-GCM crypto envelope)
│   └── config/           # Linting and configuration baselines
└── docker-compose.yml    # Local Postgres/pgvector and Redis cluster
```

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have the following installed on your local machine:
* **Node.js**: v20 or later
* **pnpm**: v9 or later (`npm install -g pnpm`)
* **Docker Desktop**: For running local databases and caching components
* **Python**: v3.11 or later (for AI Service dependencies)

### 2. Initial Setup

1. **Clone and Install Node Dependencies**:
   ```bash
   pnpm install
   ```

2. **Configure Environment Variables**:
   Copy the example template file to create your active environment setup:
   ```bash
   cp .env.example .env
   ```
   *Open `.env` and fill in local credentials.*

3. **Start Local Database & Cache Infrastructure**:
   Launch the preconfigured Postgres and Redis Docker containers:
   ```bash
   docker-compose up -d
   ```

4. **Initialize Database Client**:
   Generate the database types and run migrations:
   ```bash
   pnpm --filter @uscis-journey/db prisma:generate
   ```

---

## 🛠️ Development Script Directory

Execute commands from the monorepo root:

| Command | Action |
| :--- | :--- |
| `pnpm dev` | Run all applications and watch services concurrently (via Turborepo caching). |
| `pnpm build` | Compile and bundle all applications and internal packages. |
| `pnpm lint` | Run ESLint static analysis checks across the monorepo codebase. |
| `pnpm format` | Run Prettier formatter to align syntax structures in code files. |
| `pnpm test` | Run full unit and integration test suites. |

---

## 🔒 Security Best Practices for Developers

* **Personally Identifiable Information (PII)**: Any code handling SSNs, phone numbers, or full names must route values through the `encryptField` wrapper inside `@uscis-journey/utils/crypto` before committing updates to the database client.
* **Pre-signed S3 Uploads**: File uploads must target AWS S3 directly using short-lived pre-signed URLs provided by `backend/core-api` routes. Do not upload large files directly to server memory.
* **Secrets Management**: Never commit actual API keys or credential passwords to git. Use `.env` files and keep `.env` excluded via the root `.gitignore` setup.
