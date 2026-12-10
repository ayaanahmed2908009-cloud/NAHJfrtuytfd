# Nahj Landing Page

## Overview

Nahj is a premium landing page for a youth nonprofit organization. The site provides information about structured youth programs across three programs: Volunteer Programs (community service), Experience Programs (professional opportunities), and Content Programs (inspiration through industry talks). The application follows an institutional, calm, modern design philosophy with a dark teal (#0a2a3a) background with muted gold (#D4A847) accents.

## Sessions: Registration & Media Gallery (Dec 2026)
- Public page `/sessions` (nav link "Sessions / الجلسات"): upcoming sessions with a registration form (name, email, phone), and a media gallery of past sessions with a lightbox
- Home page shows a "Next Session" banner under the hero linking to `/sessions` (hidden when nothing is upcoming)
- Admin → **Sessions** tab: create/edit/delete sessions, open/close registration, view/remove registrants, export registrants to CSV, upload photos (resized in the browser, stored in Postgres) or add YouTube/image links
- A session moves from "upcoming" to "past" automatically once its end time (Riyadh time) has passed; registration closes at the same moment
- One registration per email per session; optional capacity limit
- Tables: `sessions`, `session_registrations`, `session_media` (in `shared/schema.ts`). `server/bootstrap.ts` creates them on startup if missing and seeds the first session (Culture: Shaping Identity and Creating Opportunities — Albara AlAuhali, Sat 12 Dec 2026, 6–8 PM, Misk, Resala)

## Admin Dashboard (/admin)
- Password-protected admin page at `/admin` route
- Default password: `nahj-admin-2024` (override with `ADMIN_PASSWORD` environment variable)
- Five tabs: Sessions, Publications, Activities, Member Applications, Form Registrations
- Publications tab: Add new publications (title AR/EN, description AR/EN, date, URL, photo URL) and delete existing ones
- Activities tab: Create activities per program (title AR/EN, description AR/EN, date, location AR/EN, spots), view registrations per activity
- Member Applications tab: View all internal member application submissions
- Form Registrations tab: View all contact form submissions from the Get Involved section
- Admin API endpoints protected with `x-admin-password` header:
  - `GET /api/publications` — public, loads publications on the publications page
  - `POST /api/admin/publications` — create publication (admin)
  - `DELETE /api/admin/publications/:id` — delete publication (admin)
  - `GET /api/admin/contacts` — view form submissions (admin)
  - `GET /api/admin/activities` — list all activities (admin)
  - `POST /api/admin/activities` — create activity (admin)
  - `DELETE /api/admin/activities/:id` — delete activity (admin)
  - `GET /api/admin/activity-registrations` — view all activity registrations (admin)
  - `GET /api/admin/member-applications` — view all member applications (admin)
- Public API endpoints:
  - `GET /api/activities?programId=X` — fetch activities for a program (used on program pages)
  - `POST /api/activities/:id/register` — register for an activity (name, email, phone)
  - `POST /api/member-applications` — submit a member application (internal form)
- Publications page (`/publications`) now loads dynamically from the database

## Recent Changes (Apr 2026)

### Internal Member Application Form
- `BecomeMemberSection.tsx` now opens an internal 10-question modal instead of redirecting to Google Forms
- Form fields: full name, email, phone, city, age, education, interests (multi-select), motivation, experience, availability
- Submissions stored in `memberApplications` DB table, viewable in admin "Member Applications" tab
- API: `POST /api/member-applications` (public), `GET /api/admin/member-applications` (admin)

### DB-Driven Activities System
- New `activities` and `activityRegistrations` DB tables in `shared/schema.ts`
- Admins create/delete activities per program from the admin Activities tab
- Each activity has: title AR/EN, description AR/EN, event date/time, location AR/EN, spots total
- Program pages (`/programs/:id`) show "Available Activities" section with DB activities
- Empty state shown when no activities exist (section always renders)
- Users can click "Register" to open a modal and submit name/email/phone
- Registrations stored in `activityRegistrations`, viewable in admin per-activity

### Program Color Correction & Static Activity Lists
- Nahjak = Blue (#4B8BFF), Resala = Yellow (#F5C842), Badir = Green (#22C55E) across TracksSection and ProgramPage
- Each program page has a static "Activities" section (from content.ts) showing bilingual activity cards
- DB-driven "Available Activities" section appears below the static section

### Become a Member Section
- New `BecomeMemberSection` component at `client/src/components/BecomeMemberSection.tsx`
- Placed on home page between Hero and About sections
- Dark teal background with 4 benefit cards (network, early access, representation, recognition)
- Bilingual AR/EN, RTL-aware

### Misk Logo Transparent in Footer
- Footer Misk logo now uses `mix-blend-mode: screen` to remove the green background on the dark footer

### Publications Photos
- Added `imageUrl` (nullable text) column to `publications` table in schema and DB (via db:push)
- Admin form now includes a "Photo URL" field so admins can add images to each publication
- PublicationsPreview cards: 44px photo area at top of each card (or placeholder icon if no image)
- Publications full page: side-by-side image + text layout (image left on desktop), graceful placeholder if no image

## Recent Changes (Mar 2026)

### Location Cards Reach Section
- ReachSection replaced 3D globe with simple location cards grouped by country
- 4 cards (Saudi Arabia, Kuwait, UAE, Germany) with flag emoji, country name, and city pins
- MapPin icon + city name for each location, always visible, no interaction needed
- Summary stat (٦ / 6 locations) displayed below the cards
- Zero dependencies on WebGL, canvas, or map libraries — works perfectly on mobile
- Fully responsive: 1 column mobile, 2 columns tablet, 4 columns desktop
- Placed after ImpactSection on home page

### Members Page (/members)
- Dedicated page at /members route with two tabs: مجلس الإدارة (Board) and الجمعية العمومية (General Assembly)
- 14 members total (6 board, 8 general assembly) displayed as elegant list with Arabic numerals
- White background, classic editorial design with gold accents
- Header navigation updated to include "الأعضاء" link pointing to /members
- Header handleNavClick updated to navigate home first when clicking hash links from non-home pages

### Programs Section Implementation (Nomakkin, Resala, Badir)
- Integrated expandable Misk Foundation-style accordion programs directly on landing page
- Uses Shadcn Accordion component for accessible expand/collapse semantics
- Three programs: Nomakkin (نُمكّن - career empowerment), Resala (رسالة - inspiration), Badir (بادر - volunteer)
- Each program displays with background image, icon, description, details, and achievements
- Full RTL (Arabic) support with flex-row-reverse layouts
- All navigation uses #tracks hash links for smooth scrolling

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **Styling**: TailwindCSS with shadcn/ui component library (New York style variant)
- **State Management**: React Query (@tanstack/react-query) for server state
- **Animations**: Framer Motion for subtle scroll animations and transitions
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: REST endpoints under `/api/*` prefix
- **Development**: Vite dev server with HMR integration

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` contains all database tables
- **Current Tables**: Users (authentication), Contacts (form submissions), Publications (press/media), MemberApplications (membership form), Activities (program events), ActivityRegistrations (event sign-ups)
- **Storage**: DatabaseStorage class uses PostgreSQL for persistent data storage

### Project Structure
```
client/           # Frontend React application
  src/
    components/   # UI components (sections, shadcn/ui primitives)
    pages/        # Route pages
    lib/          # Utilities, content, query client
    hooks/        # Custom React hooks
server/           # Backend Express application
  index.ts        # Server entry point
  routes.ts       # API route definitions
  storage.ts      # Data access layer
shared/           # Shared code between client/server
  schema.ts       # Drizzle database schema
```

### Design System
The application implements a strict design system defined in `design_guidelines.md`:
- **Colors**: White background, cyan-blue (#2BB9D6) for interactive elements, muted gold (#C8A24A) for accents
- **Typography**: Strong hierarchy with large declarative headings
- **Layout**: 12-column grid, generous whitespace, one idea per viewport
- **Motion**: Subtle fade + translate on scroll, transitions under 200ms

### Build System
- **Client Build**: Vite produces static assets to `dist/public`
- **Server Build**: esbuild bundles server code to `dist/index.cjs`
- **Path Aliases**: `@/` maps to client/src, `@shared/` maps to shared/

## External Dependencies

### Database
- PostgreSQL via `DATABASE_URL` environment variable
- Drizzle Kit for migrations (`npm run db:push`)
- connect-pg-simple for session storage

### UI Component Libraries
- Radix UI primitives (accordion, dialog, dropdown, tabs, tooltip, etc.)
- shadcn/ui component patterns with Tailwind styling
- Lucide React for icons
- Embla Carousel for carousel functionality

### Form & Validation
- React Hook Form for form state management
- Zod for schema validation
- drizzle-zod for generating Zod schemas from database tables

### 3D Visualization
- react-globe.gl for interactive 3D globe (Three.js-based)
- Graceful fallback for environments without WebGL support

### Animation
- Framer Motion for scroll animations and transitions

### Development Tools
- Replit-specific plugins for dev banner and error overlay
- TypeScript with strict mode enabled