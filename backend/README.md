# Backend Structure

The backend is built with Node.js and Express.js.

## Folders

- `server.js` - Main Express application
- `db/` - Database connection and schema
- `routes/` - API route handlers
- `controllers/` - Business logic
- `middleware/` - Express middleware

## Getting Started

1. Install dependencies: `npm install`
2. Create `.env` file with database credentials
3. Run: `npm run backend-dev` for development

## API Endpoints (To be implemented)

### Auth
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Companies
- `GET /api/companies/:id` - Get company profile
- `PUT /api/companies/:id` - Update company profile

### Invoices
- `GET /api/invoices` - List invoices
- `POST /api/invoices` - Create invoice
- `GET /api/invoices/:id` - Get invoice details
- `PUT /api/invoices/:id` - Update invoice
- `DELETE /api/invoices/:id` - Delete invoice

### Services
- `GET /api/services` - List services
- `POST /api/services` - Create service
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service

### Expenses
- `GET /api/expenses` - List expenses
- `POST /api/expenses` - Create expense
- `GET /api/expenses/report/:period` - Get expense report

### Receipts
- `POST /api/receipts` - Log payment receipt
- `GET /api/receipts/:invoiceId` - Get receipts for invoice
