# Doctor Practice Management System

Web (Next.js) + Android (React Native) + Neon PostgreSQL. Read `docs/system-description.md` before planning any task.

## Stack
- Monorepo: `apps/web` (Next.js App Router, TypeScript), `apps/mobile` (Expo React Native)
- Packages: `ui`, `schemas`, `api-client`, `services`, `db`, `config`
- Database: Neon PostgreSQL via Drizzle ORM (settings in `.env.local`, see `.agents/rules/env.md`); validation with Zod
- Data fetching: TanStack Query; auth: Auth.js with JWT for mobile
- UI: Tailwind + shadcn/ui (web), NativeWind (mobile)
- i18n: next-intl (web), i18next (mobile)

## Hard rules
1. No source file may exceed 50 lines. Split before reaching the limit.
2. Everything dynamic and reusable: config-driven forms and tables.
3. Business rules live only in `packages/services`. API routes stay thin: validate, authorize, call a service, respond.
4. Money is an integer in the smallest unit plus a currency code. Default currency is PKR (Rs), read from config, never hard-coded.
5. The daily appointment maximum is a soft cap. Never block a booking; flag appointments beyond it as extra (`is_extra`).
6. Every request carries the active hospital. Verify it belongs to the doctor or assistant.
7. Assistants never read clinical data (visits, prescriptions, records).
8. Every read or write of patient data writes an audit log entry.
9. All user-facing text comes from translation keys. English first, Urdu second, right-to-left ready.
10. Social posts are never automatic. The doctor approves each one.
11. Keep it simple. Add no library or abstraction the plan does not need.

## Process
- Write `implementation_plan.md` and `task.md` before code. Wait for approval.
- Run `/check-file-size` and the tests before finishing.
- End every task with `walkthrough.md`.

## Definition of done
Typed, validated, no file over 50 lines, service logic tested, role checks and audit log in place, walkthrough written.
