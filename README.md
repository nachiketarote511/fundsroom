# FundsRoom ERP

FundsRoom is a full-stack Mini ERP + CRM case-study application for managing customers, products, warehouse inventory, and sales challans from a role-aware internal workspace.

## Features

- Public landing page at `/` and JWT-protected internal application.
- Customer CRM with search, pagination, status/type filters, customer details, and follow-up history.
- Product catalogue with SKU uniqueness, pricing, warehouse location, current/minimum stock, and low-stock indicators.
- Inventory movement recording with IN/OUT movements, reasons, creator, and timestamps.
- Sales challan drafts, immutable product snapshots, confirmation, cancellation, and stock deduction.
- Dashboard totals for customers, products, low-stock products, and challan states, plus recent challans and low-stock products.
- Responsive React interface with role-aware navigation, loading, empty, validation, and error states.

## Tech stack

| Area | Technology |
| --- | --- |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, React Router, Axios |
| Backend | Node.js, TypeScript, Express, JWT, bcrypt, Zod |
| Database | PostgreSQL with the `pg` package and parameterized SQL queries |

The backend follows: **routes → controllers → services → PostgreSQL**. No ORM is used.

## Roles and permissions

| Module | Admin | Sales | Warehouse | Accounts |
| --- | --- | --- | --- | --- |
| Dashboard | View | View | View | View |
| Customers | Create, view, edit, delete | Create, view, edit | View | Read-only |
| Customer follow-ups | View and add | View and add | No access | View only |
| Products | Create, view, edit | View | Create, view, edit | View |
| Inventory movements | View and record | No access | View and record | No access |
| Challans | Create, view, edit drafts, confirm, cancel | Create, view, edit drafts, confirm, cancel | No access | View only |

Accounts customer management is read-only: they cannot add, edit, or delete customers. Only Admin and Sales can add customer follow-ups.

## Core workflows

### Customers and follow-ups

Customers include contact, business, GST, type, status, address, notes, and optional follow-up date fields. Follow-ups belong to a customer and store a note, optional follow-up date, creator, and creation time.

### Products and inventory

Products maintain a unique SKU, category, unit price, current stock, minimum stock, and warehouse location. A product is low stock when `current_stock <= minimum_stock`. Every stock IN or OUT operation creates a `stock_movements` record. OUT movements are rejected when stock is insufficient.

### Sales challans and stock safety

Creating or editing a draft challan does not change inventory. On confirmation, the server starts a PostgreSQL transaction, locks the challan and relevant product rows with `FOR UPDATE`, verifies all requested quantities, deducts stock, records an OUT movement for each item, and marks the challan as `CONFIRMED`.

If any item is insufficient, the transaction rolls back and no stock is changed. Challan items store product name, SKU, and unit price snapshots, so existing challans retain their historical data after product edits.

## Authentication

`POST /api/auth/login` validates email/password with bcrypt and returns a JWT plus a safe user object. Protected requests send the token as:

```http
Authorization: Bearer <token>
```

Password hashes are never returned by the API.

## Environment variables

Create environment files from the included examples.

### `server/.env`

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/fundsroom
JWT_SECRET=replace_with_a_long_random_secret
PORT=4000
CLIENT_URL=http://localhost:5173
```

### `client/.env`

```env
VITE_API_URL=http://localhost:4000/api
```

`DATABASE_URL` can point to local PostgreSQL or a hosted PostgreSQL provider such as Neon. In production, the server pool enables SSL.

## Installation and local run

Prerequisites: Node.js, npm, and PostgreSQL.

```bash
# Install dependencies
cd server && npm install
cd ../client && npm install

# Configure environment files
# Copy server/.env.example to server/.env
# Copy client/.env.example to client/.env
```

Start the backend and frontend in separate terminals:

```bash
cd server
npm run dev
```

```bash
cd client
npm run dev
```

The frontend is served by Vite (default: `http://localhost:5173`) and the API defaults to port `4000`.

## Database setup

Create a PostgreSQL database, then run the schema followed by the seed data from the project root:

```bash
psql -d fundsroom -f database/schema.sql
psql -d fundsroom -f database/seed.sql
```

The schema creates users, customers, follow-ups, products, stock movements, challans, and challan items, along with enum types, foreign keys, indexes, and stock-related constraints.

For Neon, create a database, copy its connection string into `DATABASE_URL`, then run the same schema and seed commands using that connection.

## Demo credentials

All seeded users use the password `Password123!`.

| Role | Email |
| --- | --- |
| Admin | `admin@fundsroom.test` |
| Sales | `sales@fundsroom.test` |
| Warehouse | `warehouse@fundsroom.test` |
| Accounts | `accounts@fundsroom.test` |

## API overview

All responses follow either `{ "success": true, "data": ... }` or `{ "success": false, "message": "..." }`.

| Endpoint | Purpose |
| --- | --- |
| `POST /api/auth/login` | Sign in and receive a JWT |
| `GET /api/dashboard` | Dashboard totals, recent challans, and low-stock products |
| `GET, POST /api/customers` | List/search customers or create a customer |
| `GET, PUT, DELETE /api/customers/:id` | View, edit, or delete a customer |
| `GET, POST /api/customers/:id/followups` | View or add customer follow-ups |
| `GET, POST /api/products` | List/search products or create a product |
| `GET, PUT /api/products/:id` | View or edit a product |
| `GET, POST /api/inventory/movements` | View or record stock movements |
| `GET, POST /api/challans` | List challans or create a draft |
| `GET, PUT /api/challans/:id` | View or edit a draft challan |
| `POST /api/challans/:id/confirm` | Confirm a draft and deduct stock atomically |
| `POST /api/challans/:id/cancel` | Cancel a draft challan |

`postman_collection.json` contains requests for the implemented API workflows.

## Project structure

```text
client/
  src/
    components/    Shared UI components
    context/       Authentication state
    layouts/       Authenticated application shell
    pages/         Landing, login, dashboard, CRM, inventory, challan pages
    services/      Axios API client
server/
  src/
    config/        Environment and PostgreSQL pool
    controllers/   Request handlers
    middleware/    Authentication, authorization, error handling
    routes/        REST route definitions
    services/      Business and database logic
    validators/    Zod schemas
database/
  schema.sql
  seed.sql
```

## Deployment

The frontend can be deployed to Vercel or Netlify, and the Express server to Render or Railway. Set `VITE_API_URL` to the deployed API URL, `CLIENT_URL` to the deployed frontend origin, and provide `DATABASE_URL` and a strong `JWT_SECRET` on the backend. A Neon PostgreSQL connection string can be used for the production database.
