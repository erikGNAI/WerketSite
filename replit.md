# Overview

Werket Creative Agency is a full-stack web application built for a Melbourne-based creative agency specializing in branding, marketing, and visual media production. The application serves as a company portfolio and contact platform, featuring a modern single-page design with sections for services, work showcase, about information, testimonials, and contact forms. The system handles contact inquiries through a REST API and stores them for business management.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query (React Query) for server state management and API calls
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Styling**: Tailwind CSS with custom CSS variables for brand colors (Purple: #807aff, Yellow: #ffee00, Gray: #686868)

## Backend Architecture  
- **Runtime**: Node.js with Express.js server framework
- **API Design**: RESTful API with JSON responses
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Validation**: Zod schemas for request/response validation shared between client and server
- **Development Storage**: In-memory storage implementation for development (MemStorage class)
- **Production Storage**: PostgreSQL database with connection pooling via Neon Database serverless driver

## Data Storage Solutions
- **Database**: PostgreSQL configured for production via Drizzle Kit
- **Schema Management**: Shared TypeScript schemas between client and server using Drizzle-Zod integration
- **Tables**: Users table for authentication and contact_inquiries table for form submissions
- **Development Mode**: In-memory storage for rapid development and testing

## Authentication & Authorization
- **Current State**: Basic user schema defined but authentication not yet implemented
- **Prepared Infrastructure**: User table with username/password fields ready for future auth implementation
- **Session Management**: Express session setup prepared with connect-pg-simple for PostgreSQL session store

## API Endpoints
- `POST /api/contact` - Submit contact inquiry forms with validation
- `GET /api/contact-inquiries` - Retrieve all contact inquiries (admin functionality)
- Error handling middleware with structured JSON responses
- Request logging with performance metrics for API calls

# External Dependencies

## Core Technologies
- **Neon Database**: Serverless PostgreSQL database hosting
- **Vite**: Frontend build tool with React plugin and development server
- **Replit Integration**: Development environment with runtime error overlay and cartographer plugins

## UI & Styling
- **Radix UI**: Complete set of accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Inter font family for typography

## Development Tools
- **TypeScript**: Type safety across the entire stack
- **ESBuild**: Fast bundling for production builds
- **Drizzle Kit**: Database migration and schema management tools
- **PostCSS**: CSS processing with Autoprefixer plugin

## Third-party Services
- **Unsplash**: Stock photography for placeholder images in work showcase
- **External Assets**: Brand logo and design assets stored in attached_assets directory