# Airavata Technologies Website

## Overview

A modern, responsive technology company website for Airavata Technologies built with React and Express. The application features a futuristic, professional design with animated components, glass-morphism UI effects, and a blue-cyan color theme. The site showcases the company's services including web development, mobile apps, cloud solutions, AI automation, and cybersecurity.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS v4 with custom CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for smooth transitions and effects
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite with path aliases (@/, @shared, @assets)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Development Server**: Vite dev server with HMR integration
- **API Structure**: RESTful endpoints prefixed with /api
- **Storage Layer**: Abstract storage interface with in-memory implementation (MemStorage), designed for easy database integration

### Database Schema
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: shared/schema.ts
- **Current Tables**: Users table with id, username, password fields
- **Validation**: Zod schemas for type-safe validation

### Project Structure
```
client/           # Frontend React application
  src/
    components/   # Reusable UI components
      layout/     # Navbar, Footer
      sections/   # Page sections (Hero, About, Services, etc.)
      ui/         # shadcn/ui components
    pages/        # Route components (Home, Portfolio, NotFound)
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Express backend
shared/           # Shared types and schema between client/server
```

### Design Patterns
- Component-based architecture with separation of layout, sections, and UI primitives
- Glass-morphism effects using backdrop-blur and transparency
- Responsive design with mobile-first approach
- Custom hooks for scroll progress, intersection observer, and mobile detection

## External Dependencies

### Third-Party Services
- **EmailJS**: Contact form email delivery (browser-based, loaded via CDN)
  - Service ID, Template ID, and Public Key configured in contact component

### Database
- **PostgreSQL**: Via Neon serverless driver (@neondatabase/serverless)
- **Connection**: DATABASE_URL environment variable required

### Key NPM Packages
- **UI**: Radix UI primitives, Lucide React icons, class-variance-authority
- **Animation**: Framer Motion
- **Forms**: React Hook Form with Zod resolver
- **Carousel**: Embla Carousel
- **Charts**: Recharts

### Deployment
- **Vercel Configuration**: Static build with SPA rewrites configured
- **Build Output**: dist/public directory