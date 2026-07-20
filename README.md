# MY DESHAL APP - Monorepo

Welcome to **MY DESHAL APP**, an enterprise-grade platform combining a modern frontend application and robust backend ERP integration services.

## System Architecture Overview

```
MY DESHAL APP (Monorepo Root)
├── deshal-ui/          # Frontend Web Application (Next.js 14, TypeScript, Tailwind CSS, App Router)
├── deshal-backend/     # Backend Services (ERPNext / Frappe integrations & Python utilities)
└── docs/               # System architecture blueprints & technical documentation
```

## Getting Started

### 1. Frontend (`deshal-ui`)

Navigating to the UI workspace:
```bash
cd deshal-ui
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 2. Backend (`deshal-backend`)

Navigating to backend workspace:
```bash
cd deshal-backend
pip install -r requirements.txt
```

## Core Tech Stack
- **Frontend**: Next.js 14+ (App Router), React 18, TypeScript, Tailwind CSS, Lucide Icons
- **Backend / ERP**: ERPNext, Frappe Framework, Python 3.10+, FastAPI
- **Architecture**: Monorepo with isolated UI and Backend boundaries
