# Doctor Practice Management System – System Description

**Version 1.0 · Architecture and product overview · Web (Next.js) + Android (React Native) + Neon PostgreSQL**

## 1. Purpose and Vision

This system is a unified platform for doctors who practice at several hospitals. It lets a doctor manage their profile, schedules, patients, prescriptions, finances and public awareness content from one place, on the web and on an Android app that share the same backend and the same features.

The core problems it solves:
- Doctors split their time across hospitals, each with different timings, fees and revenue shares, and have no single view of it.
- Appointment loads are uncontrolled; a doctor cannot cap daily patients per hospital.
- Patient history, prescriptions and previous records are scattered on paper or in separate tools.
- Doctors have no clear view of what they earn, what they owe hospitals, and what they pay assistants.

## 2. Goals and Non-Goals

### Goals
- One account per doctor, many hospitals, each with its own timings, daily maximum and fee split.
- Secure, confidential patient records with strict access control and audit trail.
- Fast prescription writing using a searchable medicine database (by name or formula).
- Clear earnings dashboard: gross fees, hospital share, doctor share, assistant cost, net income.
- Assistants can book appointments on a doctor's behalf with limited permissions.
- Public awareness video library linked to the doctor's social media.
- Clean, reusable code: every file at most 50 lines, dynamic components, no unnecessary complexity.

### Non-goals (version 1)
- Online payment gateway for patients (fees are recorded, not collected, in v1).
- Video consultation / telemedicine.
- Patient login, hospital accounts, multiple languages and multiple currencies: designed for now, delivered in later versions (see section 15).
- iOS app (React Native keeps this open for later).

## 3. Users and Roles

Patients and hospitals do not log in during version 1: patients are records created by the doctor or assistant, and hospitals are records owned by the doctor. Both get their own accounts in later versions (section 15).

| Role | Description | Key permissions |
|---|---|---|
| Doctor | Primary user and account owner | Full access to own profile, hospitals, patients, prescriptions, finances, videos, assistants |
| Assistant | Staff member added by a doctor | Book, reschedule and cancel appointments; view schedule; register patients. No access to medical history, prescriptions or finances |
| Admin (platform) | System operator | Manage medicine database, moderate content, support. No access to patient records |
| Patient (later version) | Person receiving care, with their own login | Book and cancel appointments; view own visits, prescriptions and history |
| Hospital (later version) | Organisation account with its own screens | Manage its schedule, confirm fee-split figures, view appointment counts for its doctors |

## 4. Functional Requirements

### 4.1 Doctor Registration and Profile
- Sign up with email/phone and password, with email or OTP verification.
- Profile: full name, photo, registration/license number, qualifications, years of experience, contact details, short bio.
- Multiple specializations selected from a managed list (cardiology, dermatology, and so on), with one marked primary.
- Social media links (YouTube, Facebook and Instagram, each optional) used by the awareness module.

### 4.2 Hospital Management
A doctor can add any number of hospitals where they practice. For each hospital:
- Name, address, city, contact number.
- Weekly timings: day, start time, end time, supporting multiple slots per day.
- Appointment fee charged to the patient.
- Fee-split arrangement with the hospital (see 4.3).
- Daily appointment maximum (see 4.4).
- Active/inactive flag, so past hospitals keep their history.

### 4.3 Fee and Revenue Split
Each hospital has its own financial arrangement:
- Appointment fee: the amount the patient pays for one visit.
- Split type: percentage (for example 30% to hospital) or fixed amount per appointment.
- Hospital share and doctor share are calculated automatically per appointment and stored as a snapshot, so later changes to the arrangement do not rewrite history.
- Optional per-hospital adjustments (discounted or free follow-up visits).

Formula per appointment: `hospital_share = fee × percent` (or fixed amount); `doctor_share = fee − hospital_share`.

**Currency.** The system launches with Pakistani rupees (`PKR`, shown as `Rs`, for example `Rs 1,500`) as its only currency, held as one default setting rather than written into the code. Money is stored as integers in the smallest unit together with a currency code, and every appointment keeps its currency as part of its snapshot. In the later multi-currency version each hospital's currency follows its country, so doctors and hospitals elsewhere see their own currency. Earnings are reported per currency, and conversion to one reporting currency is added then.

### 4.4 Daily Appointment Maximum (Soft Cap)
- The doctor sets a daily maximum number of appointments for each hospital, optionally different per weekday.
- The maximum is a soft cap: bookings are never blocked, and the doctor can keep accepting patients beyond it.
- Once the maximum is reached, the system shows a notice that the daily maximum has been reached and that any further appointment is an extra appointment; the booker confirms before adding it.
- Extra appointments are flagged (`is_extra`), shown with an `Extra` badge in schedules, and reported separately in earnings.
- The count and the extra flag are set on the server inside the booking transaction, so web, mobile and assistant bookings are numbered correctly.

### 4.5 Appointments
- Book by doctor or assistant: choose hospital, date, time slot (within that hospital's timings), patient (existing or new).
- Statuses: `scheduled`, `checked-in`, `completed`, `cancelled`, `no-show`.
- Daily schedule view per hospital and a combined calendar across all hospitals.
- Conflict check: the doctor cannot be booked at two hospitals in overlapping times.
- Booking counter shown while booking (for example `7 of 20 booked`); beyond the maximum it reads `Extra`.

### 4.6 Patient Records and Medical History
- Patient profile: name, age/date of birth, gender, contact, emergency contact, blood group, allergies.
- Visit record per appointment: complaints, vitals, examination notes, diagnosis, advice, follow-up date.
- Timeline view of all past visits for a patient.
- Upload previous records and relevant documents (lab reports, X-rays, discharge summaries) as PDF or image, stored in private object storage and linked to the patient and optionally to a visit.
- Full-text search across patients by name, phone, or record number.

### 4.7 Prescriptions and Medicine Database (Pharma System)
- Central medicine catalogue: brand name, generic name, formula/active ingredient, strength, dosage form (tablet, syrup, injection), manufacturer.
- Search by brand name or by formula/generic name, with type-ahead and fuzzy matching.
- Doctor builds a prescription from the search results: medicine, dose, frequency, duration, instructions (before/after food).
- Reusable prescription templates for common conditions.
- Allergy warning when a selected medicine matches a patient's recorded allergy.
- Printable and shareable PDF prescription with doctor and hospital header.
- Prescription history per patient; repeat a previous prescription in one tap.
- Admin tools to import and update the medicine catalogue from configurable sources (CSV, spreadsheet or API), with each source's permission status recorded.

### 4.8 Doctor Financial Dashboard
A dedicated earnings portal for the doctor, filterable by day, week, month, year and by hospital:
- Total appointments and total fees collected.
- Amount paid to hospitals (hospital share).
- Amount retained by the doctor (doctor share).
- Assistant payments (see 4.9).
- **Net income** = `doctor share − assistant cost`.
- Per-hospital breakdown, trend chart, and export to CSV/PDF.

### 4.9 Assistant Management
- Doctor adds assistants (name, contact, login) and assigns them to one or more hospitals.
- Assistants can book and manage appointments only for assigned hospitals.
- Doctor records the assistant's pay: fixed monthly salary, per-appointment commission, or both.
- Pay entries feed the financial dashboard so net income is accurate.
- Doctor can deactivate an assistant instantly; access is revoked on the next request.

### 4.10 Public Awareness Videos
- The doctor uploads health-awareness videos with title, description, tags and thumbnail.
- Videos are stored on a video-capable storage/CDN service and streamed, not served from the app server.
- Sharing is the doctor's choice for each video: YouTube, Facebook, Instagram, any combination, or none.
- Nothing is posted automatically. Each post is prepared as a draft and goes out only after the doctor reviews and approves it.
- Visibility: `public` or `draft`; public videos appear on a shareable doctor page.
- Direct publishing through the platforms' APIs is a later step and keeps the same approval step.

### 4.11 Notifications
- Push notifications (mobile) and in-app alerts for new bookings, cancellations, and limit reached.
- Optional SMS/WhatsApp reminders to patients in a later version.

### 4.12 Hospital Selection After Login
After signing in, the doctor chooses which hospital they are working at; everything in the app then follows that choice.
- A "Which hospital are you working at?" screen lists the doctor's active hospitals (for example Imam Clinic or Children Hospital, Karachi). If there is only one, it is selected automatically.
- The chosen hospital becomes the active context. It is kept in the session and sent with every API request, so patients, appointments, admissions and care areas are all filtered to that hospital.
- The doctor can switch hospital from the header at any time without logging out; the last used hospital is pre-selected next time.
- The server checks on every request that the hospital belongs to the doctor, or is assigned to the assistant, before returning any data.
- Assistants choose only among the hospitals assigned to them.
- The earnings dashboard stays cross-hospital, with a hospital filter.

### 4.13 Care Areas: OPD, Admissions, ICU, NICU, Emergency
Within the selected hospital, the doctor sees only the care areas that apply to their practice there.

| Care area | What the doctor sees | Main actions |
|---|---|---|
| OPD | Today's appointment queue with booked count against the daily maximum, extra appointments badged | Take history, record visit, prescribe |
| Admissions | Inpatients under the doctor: ward, bed, admission date, diagnosis | Progress notes, orders, discharge summary |
| ICU | Critical inpatients with latest vitals and daily notes | Update vitals and notes, transfer, discharge |
| NICU | Newborn inpatients with birth weight and gestational age | Daily notes, feeding and medication orders, discharge |
| Emergency | Arriving and triaged patients with arrival time and triage level | Quick prescribe, admit to ward, ICU or NICU |

- The doctor enables care areas per hospital in settings; the menu shows only enabled areas. Defaults are suggested from the doctor's specialization (a paediatrician at a children's hospital gets OPD, Admissions, NICU and Emergency; a dermatologist gets OPD only).
- All areas read and write the same patient record, so a patient moving from Emergency to Admission to ICU keeps one continuous history.
- Areas are config-driven: adding a new one means adding one configuration entry and its screen, not changing the core.

### 4.14 Patient Search and Repeat Patients
A returning patient is found in seconds and opens with their complete history.
- One search box, available on every screen and in the booking flow, finds a patient by name (partial or fuzzy), NIC or mobile number.
- Results show name, age, masked NIC, mobile and last visit date.
- Opening a patient shows the full history: previous visits, diagnoses, prescriptions, admissions and uploaded records, with a filter for the current hospital.
- Booking starts with a search: if the patient exists the appointment attaches to the existing record; if not, a quick-register form takes name, NIC and mobile.
- NIC and mobile are checked on save, and a possible duplicate triggers a warning before a second record is created.
- Assistants can search to book but see only identity fields and last visit date, never clinical history.
- Every search and record open is written to the audit log.

## 5. Non-Functional Requirements

| Area | Requirement |
|---|---|
| Security | Encryption in transit (TLS) and at rest; role-based access; audit log of every access to patient data |
| Privacy | Patient data visible only to the treating doctor; assistants cannot read clinical data |
| Performance | Page and API responses under 300 ms for common operations; medicine search under 150 ms |
| Availability | Target 99.9%; Neon automated backups and point-in-time recovery |
| Scalability | Stateless API, serverless-friendly, indexed queries, pagination everywhere |
| Usability | Responsive web, thumb-friendly mobile UI, minimal taps to book or prescribe |
| Maintainability | Max 50 lines per file, shared component library, typed code, consistent naming |
| Compatibility | Modern browsers; Android 8 and above |
| Localization | Screen text from translation keys, locale-aware dates and numbers, a currency code on every money value; new languages and currencies added without code changes |

## 6. Technology Stack

| Layer | Choice | Reason |
|---|---|---|
| Database | Neon (serverless PostgreSQL) | Relational integrity for finance and records, branching, autoscaling, backups |
| Web app | Next.js (App Router) with TypeScript | Server rendering, API routes, one codebase for pages and backend |
| Mobile app | React Native (Expo) with TypeScript | Android now, iOS later, shares logic with the web |
| API layer | Next.js route handlers with a shared service layer | One backend for web and mobile |
| ORM | Drizzle ORM (or Prisma) | Typed queries, migrations, works well with Neon serverless driver |
| Validation | Zod | One schema used on client and server |
| Auth | Auth.js (NextAuth) or Clerk with JWT for mobile | Secure sessions, role claims |
| Data fetching | TanStack Query | Caching and optimistic updates on web and mobile |
| UI | Tailwind CSS + shadcn/ui (web), NativeWind (mobile) | Fast, consistent, reusable components |
| File storage | S3-compatible private bucket (or Cloudflare R2) | Encrypted documents, signed URLs |
| Video | Cloudflare Stream, Mux, or YouTube unlisted embeds | Offloads transcoding and streaming |
| Charts | Recharts (web), Victory Native (mobile) | Earnings dashboards |
| Hosting | Vercel for web/API, EAS for mobile builds | Simple deployment pipeline |
| Localization | next-intl (web), i18next (mobile) | Translation keys from day one: English first, Urdu second, others later |

## 7. Architecture

The system is a monorepo with three kinds of packages: apps, shared packages, and the database layer.

```
Clients: Next.js Web App  |  React Native Android App
               \          /
    Shared API (Next.js route handlers, JWT/session)
                    |
    Service layer (business rules: fees, limits, access)
                    |
Drizzle ORM -> Neon PostgreSQL | Object storage | Video CDN
```

### Key principles
- Business rules (fee split, daily limit, permissions) live only in the service layer, never in UI code.
- The web and mobile apps call the same API and share Zod schemas, types and API hooks from a common package.
- Every API route is thin: validate input, check permission, call a service, return the result.
- All money values are stored as integers in the smallest currency unit together with a currency code, which avoids rounding errors and keeps the system independent of any one currency.

### 7.1 Suggested Monorepo Structure
- `/apps/web`: Next.js app (pages, layouts)
- `/apps/mobile`: React Native app (screens, navigation)
- `/packages/ui`: Reusable components (Button, Input, Card, DataTable, Modal)
- `/packages/schemas`: Zod schemas and shared TypeScript types
- `/packages/api-client`: TanStack Query hooks used by web and mobile
- `/packages/services`: Business logic (booking, fees, prescriptions, earnings)
- `/packages/db`: Drizzle schema, migrations, query helpers
- `/packages/config`: Constants, roles, permission map

### 7.2 The 50-Line Rule: How to Apply It
- **One component, one job.** A form is composed from small field components; a table from a header, row and pagination component.
- **Hooks for logic.** Data fetching and form state live in hooks (`useAppointments`, `useFeeSplit`), not inside components.
- **Config-driven UI.** Forms and tables are generated from field definitions, so adding a field means adding one line to a config, not a new component.
- **Small services.** One service function per file (`bookAppointment.ts`, `calculateSplit.ts`, `checkDailyLimit.ts`).
- **Schema per entity.** One Drizzle table file and one Zod schema file per entity.
- **Automated check.** A lint rule or CI script fails the build if any source file exceeds 50 lines.

### 7.3 Reusable Component Library
- `DynamicForm`: All create/edit forms, built from a field config and Zod schema
- `DataTable`: Lists of patients, appointments, medicines, with search, sort, pagination
- `SearchSelect`: Medicine search, patient search, specialization picker
- `StatCard` and `TrendChart`: Earnings dashboard widgets
- `TimeSlotPicker`: Appointment booking with remaining-slot indicator
- `FileUploader`: Records and video upload with progress and validation
- `ConfirmDialog` and `Toast`: Consistent feedback across apps
- `RoleGate`: Show or hide UI by role

## 8. Data Model

All tables use UUID primary keys, `created_at` and `updated_at` timestamps, and soft deletion where history matters.

| Table | Key columns | Notes |
|---|---|---|
| `users` | `id`, `email`, `phone`, `password_hash`, `role`, `is_active` | Doctors, assistants, admins |
| `doctors` | `user_id`, `full_name`, `license_no`, `qualifications`, `bio`, `photo_url` | One per doctor user |
| `specializations` | `id`, `name` | Master list |
| `doctor_specializations` | `doctor_id`, `specialization_id`, `is_primary` | Many-to-many |
| `doctor_socials` | `doctor_id`, `platform`, `url` | Social links |
| `hospitals` | `id`, `doctor_id`, `name`, `address`, `city`, `country`, `phone`, `is_active` | Per-doctor hospital record |
| `hospital_timings` | `id`, `hospital_id`, `weekday`, `start_time`, `end_time` | Multiple slots per day |
| `hospital_terms` | `hospital_id`, `fee`, `currency`, `split_type`, `split_value`, `daily_max` | Fee, split and daily maximum |
| `assistants` | `id`, `user_id`, `doctor_id`, `pay_type`, `pay_amount`, `is_active` | Linked to a doctor |
| `assistant_hospitals` | `assistant_id`, `hospital_id` | Which hospitals the assistant serves |
| `assistant_payments` | `id`, `assistant_id`, `amount`, `currency`, `period`, `paid_on` | Feeds net income |
| `patients` | `id`, `doctor_id`, `name`, `nic`, `mobile`, `dob`, `gender`, `blood_group`, `allergies` | Encrypted sensitive fields; searchable by name, NIC, mobile |
| `appointments` | `id`, `doctor_id`, `hospital_id`, `patient_id`, `booked_by`, `starts_at`, `status`, `is_extra`, `queue_no`, `currency`, `fee`, `hospital_share`, `doctor_share` | Share snapshot stored per row |
| `visits` | `id`, `appointment_id`, `admission_id`, `complaints`, `vitals`, `notes`, `diagnosis`, `follow_up_date` | Clinical record |
| `patient_documents` | `id`, `patient_id`, `visit_id`, `file_key`, `type`, `uploaded_by` | Private storage reference |
| `medicines` | `id`, `brand_name`, `generic_name`, `formula`, `strength`, `form`, `manufacturer`, `registration_no`, `source_id`, `verified` | Indexed for search |
| `prescriptions` | `id`, `visit_id`, `patient_id`, `doctor_id`, `notes` | Header |
| `prescription_items` | `id`, `prescription_id`, `medicine_id`, `dose`, `frequency`, `duration`, `instructions` | Lines |
| `prescription_templates` | `id`, `doctor_id`, `name`, `items` (JSON) | Reusable sets |
| `awareness_videos` | `id`, `doctor_id`, `title`, `description`, `video_url`, `thumbnail_url`, `status` | Public content |
| `audit_logs` | `id`, `user_id`, `action`, `entity`, `entity_id`, `ip`, `at` | Every sensitive read or write |
| `hospital_care_areas` | `hospital_id`, `area` (`opd`, `admission`, `icu`, `nicu`, `emergency`) | Care areas the doctor covers at each hospital |
| `admissions` | `id`, `patient_id`, `hospital_id`, `area`, `bed`, `triage_level`, `admitted_at`, `discharged_at`, `diagnosis`, `status` | Emergency, ward, ICU and NICU stays |
| `progress_notes` | `id`, `admission_id`, `note`, `vitals`, `written_by`, `at` | Daily inpatient notes |
| `medicine_sources` | `id`, `name`, `format`, `field_mapping` (JSON), `permission_status`, `licence_note`, `version`, `is_enabled` | Registry of import sources, such as DRAP |

**Important indexes:** trigram (`pg_trgm`) index on `medicines.brand_name`, `generic_name` and `formula` for fast fuzzy search; composite index on `appointments (hospital_id, starts_at)` for daily maximum counts; index on `patients (doctor_id, name)`, `(doctor_id, nic)` and `(doctor_id, mobile)`.

## 9. Key Business Logic

### 9.1 Booking with Daily Maximum
1. Receive the booking request (doctor, hospital, date, time, patient).
2. Verify the caller's role and, for assistants, that they are assigned to that hospital.
3. Verify the time falls inside the hospital's configured timings and does not overlap another hospital for that doctor.
4. Inside a transaction, count non-cancelled appointments for that hospital and date and compare the count with the daily maximum.
5. If the maximum is already reached, show the maximum-reached notice; once the booker confirms, save the appointment as extra (`is_extra = true`). The booking is never rejected.
6. Calculate the hospital and doctor share from the hospital terms, save the appointment with the snapshot, and return the new booked count and whether it was extra.

### 9.2 Earnings Calculation
- `Gross` = sum of appointment fees for completed appointments in the period.
- `Hospital total` = sum of stored hospital shares.
- `Doctor share` = `gross − hospital total`.
- `Assistant cost` = sum of assistant payments in the period.
- `Net income` = `doctor share − assistant cost`.
All figures read from stored snapshots, so changing a hospital's terms never alters past totals.

### 9.3 Medicine Search
- Single search box queries brand name, generic name and formula together.
- Results ranked by exact match, prefix match, then fuzzy similarity.
- Debounced requests with cached results on the client.

### 9.4 Medicine Catalogue Data Sources
The best starting point for Pakistan is DRAP's own registered-drugs list, but DRAP restricts how it may be used, so it is switched on only once the permission question is settled.

**Recommended approach:**
1. Build the import as a source-driven pipeline: each source is one configuration entry (`name`, `format`, `field_mapping`, `permission_status`, `licence_note`, `version`, `is_enabled`), so DRAP or any other source can be added or switched on later without code changes.
2. Add DRAP's Registered Drugs Index as a disabled source marked `"permission to be confirmed"`, and enable it once that is settled.
3. Until then, seed a small hand-checked starter set from the Pakistan National Essential Medicines List 2025 so search and prescribing work from day one.
4. Match generic names against RxNorm or RxTerms so a search by formula finds spelling variants.
5. Keep `source_id`, `registration_no` and `verified` on every medicine row, and treat imported rows as unverified until an admin reviews them.
6. Re-import on a schedule and show the catalogue's last-updated date on the prescription screen.
7. For worldwide versions, add each country's regulator list as another source configuration.

## 10. Security and Confidentiality
- **Authentication:** strong password policy, optional two-factor authentication for doctors, short-lived access tokens with refresh rotation.
- **Authorization:** every query is scoped by `doctor_id`; role checks happen in the service layer; assistants have no route to clinical tables.
- **Encryption:** TLS everywhere; database encryption at rest (Neon); additional field-level encryption for notes and diagnosis; encrypted object storage.
- **Documents:** stored in a private bucket and served only through short-lived signed URLs after a permission check.
- **Audit trail:** every view, edit, export and download of patient data is logged with user, time and IP.
- **Input safety:** Zod validation on every request, parameterized queries through the ORM, rate limiting and upload type/size checks.
- **Mobile:** tokens kept in secure storage, optional biometric unlock, screen-capture protection on clinical screens.
- **Backups and recovery:** automated backups, point-in-time restore, tested recovery procedure.
- **Compliance:** design aligned with applicable health-data privacy rules of the operating country (consent, retention, right to deletion); to be confirmed with legal counsel before launch.

## 11. Main Screens

### Doctor (web and mobile)
- Dashboard: today's appointments for the active hospital, booked count against the daily maximum, quick earnings summary.
- Hospitals: list, add/edit, timings, fee split, daily limit.
- Appointments: calendar and list, booking, status updates.
- Patients: list, profile, timeline, documents.
- Visit and prescription: history, vitals, medicine search, prescription preview and PDF.
- Earnings: filters, breakdown by hospital, assistant costs, net income, export.
- Assistants: add, assign hospitals, set pay, deactivate.
- Awareness videos: upload, manage, share links.
- Profile and settings.
- Hospital selector: the first screen after login; switch hospital from the header at any time.
- Care areas menu: OPD, Admissions, ICU, NICU, Emergency, shown per hospital and according to the doctor's skills.
- Patient search: by name, NIC or mobile from any screen, opening the full history.

### Assistant
- Schedule and booking screen limited to assigned hospitals, with patient registration.

### Admin
- Medicine catalogue management and import; specialization list; user support tools.

## 12. API Overview

| Area | Example endpoints |
|---|---|
| Auth | `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh` |
| Doctor | `GET/PUT /doctor/profile`, `POST /doctor/specializations` |
| Hospitals | `GET/POST /hospitals`, `PUT /hospitals/:id`, `PUT /hospitals/:id/terms` |
| Appointments | `GET /appointments?date=&hospitalId=`, `POST /appointments`, `PATCH /appointments/:id/status` |
| Patients | `GET/POST /patients`, `GET /patients/:id/timeline` |
| Visits | `POST /visits`, `PUT /visits/:id` |
| Documents | `POST /patients/:id/documents`, `GET /documents/:id/signed-url` |
| Medicines | `GET /medicines/search?q=` |
| Prescriptions | `POST /prescriptions`, `GET /prescriptions/:id/pdf` |
| Earnings | `GET /earnings/summary?from=&to=&hospitalId=` |
| Assistants | `GET/POST /assistants`, `POST /assistants/:id/payments` |
| Videos | `POST /videos`, `GET /videos`, `PATCH /videos/:id` |
| Hospital context | `GET /context`, `POST /context/hospital` |
| Patient search | `GET /patients/search?q=` |
| Admissions | `GET/POST /admissions?area=`, `PATCH /admissions/:id/discharge` |

## 13. Delivery Roadmap

1. **Foundation**: Monorepo, Neon setup, auth, roles, shared UI library, 50-line lint check -> Skeleton running on web and mobile
2. **Practice setup**: Doctor profile, specializations, hospitals, timings, fee split, daily limit -> Doctor can configure practice
3. **Appointments**: Hospital selection, booking with daily maximum and extra flag, calendar, assistant role -> Core scheduling live
4. **Clinical**: Patients and search (name, NIC, mobile), visits, OPD, admissions, ICU, NICU, emergency, document uploads, audit log -> Secure record keeping
5. **Pharma**: Medicine catalogue import, search, prescriptions, templates, PDF -> Prescribing workflow
6. **Finance**: Earnings dashboard, assistant payments, exports -> Full financial visibility
7. **Awareness**: Video upload, sharing, public doctor page -> Public outreach
8. **Hardening**: Security review, performance tuning, backups drill, beta release -> Production ready
9. **Later versions**: Patient login and booking, hospital accounts and screens, multi-language, multi-currency conversion, direct social publishing with doctor approval -> Platform ready for worldwide use

## 14. Risks and Mitigations

| Risk | Mitigation |
|---|---|
| Leak of patient data | Row scoping, field encryption, signed URLs, audit logs, security review before launch |
| Wrong earnings figures | Integer money, per-appointment share snapshots, automated tests on the split logic |
| Wrong extra-appointment count under concurrent requests | Count and extra flag set inside a database transaction with locking |
| Incomplete or inaccurate medicine data | Licensed or verified dataset, admin review workflow, versioned imports |
| Large video uploads | Direct-to-storage uploads, external video streaming service |
| Code growing complex despite the 50-line rule | CI enforcement, config-driven components, code review checklist |

## 15. Decisions and Open Questions

### Decided
- **Launch market:** Pakistan first, worldwide in later versions. `Rs` (`PKR`) is the only currency at launch, set as a default rather than hard-coded; later each hospital's currency follows its country (section 4.3).
- **Currency and language:** English first, then Urdu as the second language; multi-currency and further languages are later versions. Built in now: a currency code on every money value, all screen text read from translation keys, locale-aware dates and numbers, and layouts that can flip right-to-left for Urdu.
- **Patient accounts (later):** patients get a login to book appointments and see their own history and visits. Built in now: an optional user link on the patient record and role-checked booking and visit APIs.
- **Hospital accounts (later):** hospitals get their own accounts, screens and access, including confirming fee-split figures. Built in now: hospitals are separate records that can later be linked to an owner account.
- **Social sharing:** YouTube, Facebook and Instagram at the doctor's choice. Nothing is auto-posted; every post needs the doctor's approval (section 4.10).
- **Medicine data:** no dataset is available yet; sources and the import approach are in section 9.4. The import is source-driven, so DRAP or any other source can be added later with its permission status recorded.

### Still open
- Which Pakistani health-data and privacy rules apply, to be confirmed with legal counsel before launch.
- Whether DRAP's Registered Drugs Index may be imported in bulk. The import is built to take a permission note later, so this does not block development.
