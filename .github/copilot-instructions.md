# VO Force ProBill - Copilot Instructions

## Project Overview
- **Name**: VO Force ProBill
- **Description**: Africa's First Voice Actors Invoicing Platform
- **Tech Stack**: Next.js + Node.js Express + PostgreSQL
- **Hosting**: Vercel (free tier)
- **Branding**: Red color scheme (#FF3B30) with VO Force logo

## Core Features
1. Invoice & Receipt Management
2. Automated Cost Tracking (Cost Price → Auto Expenses)
3. Profit & Loss Dashboard
4. Company Profile Management
5. Service/Product Catalog with Cost & Selling Price
6. File Upload (Logo, Documents)
7. Email Integration for Invoice/Receipt Delivery

## Project Setup Checklist

- [ ] **Scaffold the Project**
  - Initialize Next.js with TypeScript, Tailwind CSS, and App Router
  - Create backend folder structure for Express API
  - Setup environment configuration files

- [ ] **Setup Database**
  - Create PostgreSQL schema with all required tables
  - Setup database connection and migration scripts
  - Create database utilities and ORM configuration

- [ ] **Create Core Layouts & Pages**
  - Landing page with "Africa's First Voice Actors Invoicing Platform" tagline
  - Signup page with VO Force logo and red branding
  - Authentication pages (login, password reset)
  - Dashboard layout with navigation

- [ ] **Implement Authentication System**
  - User registration with email verification
  - JWT-based authentication
  - Protected routes and middleware

- [ ] **Build Core Modules**
  - Company Profile Management
  - Service/Product Catalog (with cost price & selling price)
  - Invoice Creator (with auto-expense generation)
  - Receipt Tracker
  - Profit & Loss Dashboard and Reports

- [ ] **Setup Backend API**
  - Create Express server with routes
  - Implement API endpoints for all modules
  - Setup error handling and validation

- [ ] **Install Dependencies**
  - Frontend: React, Next.js, Tailwind CSS, shadcn/ui
  - Backend: Express, PostgreSQL driver, JWT, email service
  - Dev tools: ESLint, Prettier, TypeScript

- [ ] **Create Environment Variables**
  - Database credentials
  - JWT secrets
  - API endpoints
  - Email service configuration

- [ ] **Verify Build & Setup**
  - Run development server
  - Check for build errors
  - Test basic functionality

---

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow Next.js conventions (app router, server components)
- Use Tailwind CSS for styling
- Format code with Prettier

### Branding
- Primary Red: `#FF3B30`
- Logo placement: Landing page header, signup page
- Consistent styling across all authentication pages

### Database
- All financial calculations must be done server-side
- Store cost price in services table
- Auto-generate expenses when invoices are created
- Maintain audit trails for all transactions
