# MY DESHAL APP - AI Developer Guidelines (agent.md)

## 1. Project Overview & Architecture
**MY DESHAL APP** is a modern, comprehensive cloud business platform (SaaS) designed for SMEs in Oman. It provides ERP, CRM, Spaces Management, Government Services, and AI-driven business advisory.

*   **Frontend & BFF:** Next.js 14+ (App Router), TypeScript, hosted on Hetzner / Vercel.
*   **Database, Auth & Real-time:** Supabase (PostgreSQL with Row Level Security - RLS enabled).
*   **Backend Services:** Node.js / Python microservices hosted on Hetzner VPS communicating securely with Supabase.
*   **AI Layer:** Open-source AI models (e.g., Qwen2 / Llama3 via Ollama / vLLM) hosted on Hetzner server instances.

## 2. Tech Stack Boundaries
You MUST adhere to the following stack:

*   **Frontend:** Next.js 14+ (App Router), React 18, TypeScript.
*   **Styling:** Tailwind CSS, Radix UI / Shadcn UI (for accessible unstyled components).
*   **State Management & Fetching:** Supabase Client (@supabase/supabase-js), TanStack Query (React Query).
*   **Database & Auth:** Supabase (PostgreSQL + RLS Policies + Supabase Auth).
*   **Middleware (BFF):** Next.js API Routes & Supabase Server Clients.
*   **Backend Microservices:** Node.js / Python 3.10+ hosted on Hetzner VPS.
*   **AI Integration:** Open-source LLMs (Qwen2/Llama3) hosted on Hetzner servers (processed server-side via BFF routes).

## 3. UI/UX & Styling Rules (CRITICAL)
*   **RTL First:** The platform targets Arabic users. The default document direction is RTL (`dir="rtl"`).
*   **Tailwind Logical Properties:** NEVER use physical direction utilities like `ml-`, `mr-`, `pl-`, `pr-`, `left-`, or `right-`. You MUST use logical properties: `ms-` (margin-start), `me-` (margin-end), `ps-` (padding-start), `pe-` (padding-end), `start-`, and `end-`.
*   **Dark Mode:** All components must support Dark Mode using Tailwind's `dark:` modifier.
*   **Typography:** Use modern Arabic fonts (e.g., Cairo or Tajawal) configured via `next/font/google`.
*   **Simplicity:** The UI must hide underlying ERP complexity. Use wizards and simplified forms for data entry.

## 4. Data Fetching & Security Rules
*   **Row Level Security (RLS):** All PostgreSQL tables in Supabase MUST have Row Level Security enabled to enforce tenant isolation.
*   **BFF Pattern & Server Actions:** Sensitive operations, third-party API keys, and AI endpoints must be handled securely inside Next.js API Routes or Server Components.
*   **Security:** Never expose Supabase `service_role` keys or private AI endpoints to the client. Store secrets in `.env.local`.

## 5. Coding Standards & Conventions
*   **TypeScript:** Strict mode is ON. Define interfaces/types for all Supabase table rows, API responses, and component props. Avoid `any`.
*   **Component Structure:** Use functional components and hooks. Keep components small and modular.
*   **Monorepo Structure:** 
    *   `/deshal-ui` contains the Next.js frontend & BFF application.
    *   `/deshal-backend` contains Python/Node.js backend services and Hetzner deployment scripts.

## 6. AI Interaction Directives
*   When generating code, always consider the RTL context.
*   When creating database schemas or backend logic, align with standard accounting principles and Oman VAT regulations (5%).
*   Think as a Senior Enterprise Architect: Prioritize stability, security, and scalability in every suggestion.