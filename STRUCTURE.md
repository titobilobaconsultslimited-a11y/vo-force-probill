# VO Force ProBill - Project Structure

## Overview

This is a full-stack invoicing platform for voice actors built with:
- **Frontend**: Next.js 14 + React + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: PostgreSQL

## Folder Structure

```
vo-force-probill/
│
├── src/                          # Frontend source code
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── layout.tsx            # Root layout
│   │   ├── globals.css           # Global styles
│   │   ├── signup/
│   │   │   └── page.tsx          # Signup page
│   │   ├── login/
│   │   │   └── page.tsx          # Login page
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Dashboard page
│   │   └── api/                  # API routes
│   │       └── hello/route.ts
│   ├── components/               # Reusable components
│   └── lib/                      # Utilities & helpers
│
├── backend/                      # Backend source code
│   ├── server.js                 # Express server entry point
│   ├── db/
│   │   ├── connection.js         # Database connection
│   │   └── schema.js             # Database schema & initialization
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── invoices.js           # Invoice routes (coming)
│   │   ├── services.js           # Services routes (coming)
│   │   └── expenses.js           # Expenses routes (coming)
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   ├── invoiceController.js  # Invoice logic (coming)
│   │   └── expenseController.js  # Expense logic (coming)
│   ├── middleware/
│   │   └── auth.js               # Authentication middleware
│   └── README.md
│
├── public/                       # Static assets
├── .github/
│   └── copilot-instructions.md  # Development guidelines
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.ts            # Tailwind config
├── next.config.ts                # Next.js config
├── postcss.config.js             # PostCSS config
├── .env.local                    # Local environment variables
├── .env.example                  # Example environment variables
├── .gitignore                    # Git ignore rules
└── README.md                     # Project documentation
```

## Key Files

### Frontend
- `src/app/page.tsx` - Landing page with "Africa's First Voice Actors Invoicing Platform"
- `src/app/signup/page.tsx` - Signup page with VO Force branding
- `src/app/login/page.tsx` - Login page
- `src/app/dashboard/page.tsx` - Dashboard with stats and quick actions
- `src/app/globals.css` - Red branding colors and utility classes
- `tailwind.config.ts` - Tailwind with `#FF3B30` red color

### Backend
- `backend/server.js` - Express server setup
- `backend/db/schema.js` - PostgreSQL schema with all tables
- `backend/db/connection.js` - Database connection pool

## Running the Application

### Development Frontend
```bash
npm run dev
# Open http://localhost:3000
```

### Development Backend
```bash
npm run backend-dev
# Backend runs on http://localhost:5000
```

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Setup database with schema
3. Create authentication system (JWT)
4. Implement invoice management
5. Build profit & loss calculation engine
6. Add email notifications
7. Setup file upload functionality

## Database Tables

- `users` - User accounts
- `companies` - Company profiles
- `services` - Services with cost & selling prices
- `invoices` - Invoice records
- `invoice_items` - Line items in invoices
- `receipts` - Payment receipts
- `expenses` - Expense tracking (auto-generated from invoices)
- `files` - Uploaded files & media

## Branding

- **Primary Red**: #FF3B30
- **Dark Background**: #0a0a0a
- **Logo**: VO Force microphone with red circle
- **Tagline**: "Africa's First Voice Actors Invoicing Platform"
