# Ryvlace Intelligence OS

Futuristic AI-powered engineering intelligence platform.

## Tech Stack
- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide React, Recharts
- **Backend:** Next.js Server Actions/API, Prisma ORM
- **Auth:** Clerk
- **Database:** PostgreSQL
- **Payments:** Stripe

## Project Structure
- `src/app`: App Router pages and layouts
- `src/components`: Reusable UI components
- `src/lib`: Shared utilities and database client
- `prisma`: Database schema and migrations

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   Create a `.env` file based on `.env.example` (or the one provided in the sandbox).

3. Initialize Prisma:
   ```bash
   npx prisma generate
   ```

4. Run development server:
   ```bash
   npm run dev
   ```

## Development Guidelines
- Use TypeScript for all files.
- Follow the futuristic cinematic UI design style.
- Use `framer-motion` for animations.
- Database models are defined in `prisma/schema.prisma`.
