# Nahj Landing Page

## Overview

Nahj is a premium landing page for a youth nonprofit organization. The site provides information about structured youth programs across three programs: Volunteer Programs (community service), Experience Programs (professional opportunities), and Content Programs (inspiration through industry talks). The application follows an institutional, calm, modern design philosophy with a dark teal (#0a2a3a) background with muted gold (#D4A847) accents.

## Recent Changes (Mar 2026)

### 2D SVG World Map Reach Section
- ReachSection replaced 3D globe (react-globe.gl removed) with a lightweight SVG map
- Uses d3-geo (geoNaturalEarth1 projection) + world-atlas topojson CDN — no WebGL, no canvas
- 6 gold pin markers with always-visible city name + country labels (no hover needed)
- Locations: Riyadh, Jeddah, Eastern Province (Saudi Arabia), Kuwait City, Berlin, Dubai
- Per-marker label offsets prevent overlap for nearby Saudi cities
- Static map (no zoom/pan), fully responsive via SVG viewBox scaling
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
- **Current Tables**: Users (authentication) and Contacts (form submissions)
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