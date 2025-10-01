# Overview

Werket Creative Agency is a static website built for a Melbourne-based creative agency specializing in branding, marketing, and visual media production. The application serves as a company portfolio and contact platform, featuring a modern single-page design with sections for services, work showcase, about information, testimonials, and contact forms. Contact inquiries are handled through Web3Forms service for simple, reliable email delivery without backend infrastructure.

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

## Static Deployment Architecture
- **Deployment Type**: Static HTML/CSS/JS site hosted from dist/public folder
- **Build Process**: Vite builds React app to optimized static assets
- **Contact Form**: Web3Forms service handles form submissions via POST to https://api.web3forms.com/submit
- **Environment Variables**: VITE_WEB3FORMS_ACCESS_KEY required for contact form functionality
- **Spam Protection**: Honeypot field (botcheck) included for basic spam filtering
- **Email Delivery**: Uses reply_to field for improved email deliverability

## Build Configuration
- **Build Command**: `vite build` outputs to dist/public directory
- **Output Structure**: index.html + assets/ folder containing bundled JS, CSS, video, and images
- **Asset Paths**: Absolute root paths (/) for simple deployment at domain root
- **File Sizes**: ~45MB total (primarily showreel video), JS bundle ~563KB, CSS ~72KB

# External Dependencies

## Core Technologies
- **Vite**: Frontend build tool with React plugin and development server
- **Web3Forms**: Contact form submission service for static sites (requires API access key)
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