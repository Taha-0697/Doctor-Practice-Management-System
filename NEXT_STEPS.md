# Next Steps & Run Guide — Doctor Practice Management System

## 1. What Is Currently in the System

### Monorepo Structure
- **`apps/web`** — Next.js 15 (App Router, TypeScript, Tailwind CSS, Recharts, TanStack Query)
- **`apps/mobile`** — Expo React Native (~52, Android-ready, TanStack Query, Expo SecureStore)
- **`packages/config`** — Env validation (`src/env.ts`), roles, permissions, form configs, English & Urdu i18n keys
- **`packages/schemas`** — Shared Zod schemas & TypeScript types
- **`packages/db`** — Drizzle ORM + Neon PostgreSQL (`@neondatabase/serverless` `Pool`), 25-table migration (`migrations/0000_tan_ink.sql`), and seed scripts (`seed.ts`, `seedAdmin.ts`, `seedMedicines.ts`)
- **`packages/services`** — Business rules (booking soft cap & `is_extra`, fee split snapshots, patient search & NIC masking, allergy checks, earnings totals, audit logging)
- **`packages/api-client`** — Shared TanStack Query hooks & API client
- **`packages/ui`** — Reusable UI components (`DynamicForm`, `DataTable`, `SearchSelect`, `StatCard`, `TimeSlotPicker`, `ConfirmDialog`, `RoleGate`, `Button`, `Input`, `Card`)

### Web Pages (`apps/web`)
- `/` — Sign In (with link to Sign Up; redirects `admin` to `/admin`, others to `/select-hospital`)
- `/register` — Doctor Sign Up (`POST /api/auth/register`)
- `/select-hospital` — Active hospital selector
- `/dashboard` — Today's appointments, daily maximum counter, earnings summary
- `/hospitals` — Hospital list, timings, fee split, daily maximum, care areas
- `/appointments` — Schedule, booking with soft cap / `is_extra` confirmation, status updates
- `/patients` & `/patients/[id]` — Patient search (name, NIC, mobile), quick register, clinical timeline & documents
- `/care-areas/[area]` — OPD, Admissions, ICU, NICU, Emergency views
- `/prescriptions` — Medicine search (brand/generic/formula), prescription builder, printable view
- `/earnings` — Cross-hospital earnings breakdown, charts, net income
- `/assistants` — Assistant management, hospital assignments, payments
- `/videos` — Awareness videos & doctor-approved share drafts
- `/admin` — Admin portal (medicine catalogue & sources)
- `/settings` — Profile & practice settings

### Seeded Neon Database Data
- **Admin login**: `admin@dpms.local` / `Admin@12345` (or `SEED_ADMIN_PASSWORD` if set)
- **Specializations**: Paediatrics, Cardiology, Dermatology, General Medicine
- **Medicines**: Starter set (`Panadol`, `Augmentin`, `Brufen`)
- **Medicine Sources**: `DRAP Registered Drugs Index` (disabled, marked `"permission to be confirmed"`)

---

## 2. How to Run the Web App

**Terminal Path:**
```powershell
cd "D:\Websites\Doctor Practice Management System"
```

**Development Mode (Hot Reload):**
```powershell
npm run dev
```
Open: `http://localhost:3000`

**Production Build & Start:**
```powershell
npm run build
npm --workspace=apps/web run start
```
Open: `http://localhost:3000`

---

## 3. How to Run the Mobile App (Expo React Native)

> Make sure the Web API (`npm run dev` or `npm --workspace=apps/web run start`) is running first, because the mobile app calls the web API.

**Terminal Path:**
```powershell
cd "D:\Websites\Doctor Practice Management System\apps\mobile"
```

**Start Expo Dev Server (QR code for Expo Go on Android):**
```powershell
npm start
```

**Or launch directly on an Android Emulator / USB-connected Android device:**
```powershell
npm run android
```

---

## 4. Useful Maintenance & Check Commands

Run these from the **repo root** (`D:\Websites\Doctor Practice Management System`):

```powershell
# Check 50-line file size rule across apps/ and packages/
npm run lint:lines

# Run service unit tests
npm test

# Typecheck web app
npx tsc --noEmit -p apps/web/tsconfig.json

# Generate & apply new Drizzle migrations to Neon (uses DATABASE_URL_UNPOOLED)
npx drizzle-kit generate
npx drizzle-kit migrate

# Re-run seed script
npm run db:seed
```

