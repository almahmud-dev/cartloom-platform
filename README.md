<img src="./cartloom-banner.png" alt="CartLoom" width="100%" />

# CartLoom

CartLoom is a single-vendor e-commerce platform with a customer storefront, an admin panel and a REST API.

## Contents

- [Applications](#applications)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Folder structure](#folder-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Architecture notes](#architecture-notes)
- [Security](#security)

## Applications

| Folder        | Purpose                    | Local URL             |
| ------------- | -------------------------- | --------------------- |
| `frontend`    | Customer storefront        | http://localhost:3000 |
| `admin-panel` | Store management dashboard | http://localhost:3001 |
| `backend`     | REST API                   | http://localhost:5000 |

## Features

### Storefront

- Home page with featured, best-selling and new-arrival products
- Product listing, product details, categories and search
- Cart, cart drawer, wishlist and checkout
- Registration, login and password recovery
- Account area for profile, addresses and order history
- `sitemap.js` and `robots.js` for SEO

### Admin panel

- Sales overview, recent orders and top products
- Product, category and brand management
- Order, payment, inventory and coupon management
- Customer, review and staff management
- Reports, settings and permission-based access

### API

- Modules for auth, users, customers, products, categories, brands, cart, orders, payments, coupons, inventory, reviews, dashboard and uploads
- JWT authentication with role-based authorization
- Request validation, rate limiting and centralized error handling
- Image uploads through Cloudinary
- Email templates for OTP, welcome and order confirmation

## Tech stack

| Layer                | Tools                                              |
| -------------------- | -------------------------------------------------- |
| Storefront and admin | Next.js (App Router), React, JavaScript, ESLint    |
| API                  | Node.js, Express 5, CommonJS                       |
| Database             | MongoDB with Mongoose 9                            |
| Authentication       | jsonwebtoken, bcrypt, cookie-parser, otp-generator |
| Validation           | Zod 4                                              |
| Security             | Helmet, CORS, express-rate-limit                   |
| Files                | Multer, Cloudinary                                 |
| Email                | Nodemailer                                         |
| Logging              | Pino, Morgan                                       |
| Performance          | compression                                        |

## Folder structure

```text
cartloom/
├── frontend/                 # Customer storefront
│   ├── public/
│   ├── styles/               # Global, theme, typography, utilities
│   └── src/
│       ├── app/              # Routes: (auth), (storefront)
│       ├── components/       # Reusable UI
│       ├── sections/         # Page-level sections
│       ├── services/         # API calls
│       ├── context/          # Cart state
│       ├── hooks/
│       ├── helper/
│       ├── config/
│       └── constants/
│
├── admin-panel/              # Management dashboard
│   ├── public/
│   ├── styles/
│   └── src/
│       ├── app/              # Routes: (auth), (dashboard)
│       ├── components/
│       ├── sections/
│       ├── services/
│       ├── context/          # Auth and sidebar state
│       ├── providers/
│       ├── hooks/
│       ├── helper/
│       ├── config/
│       └── constants/
│
├── backend/                  # REST API
│   ├── tests/                # fixtures, integration, unit
│   └── src/
│       ├── index.js          # Server entry point
│       ├── app.js            # Express app
│       ├── config/           # env, database, CORS, Cloudinary
│       ├── modules/          # Feature modules
│       ├── routes/           # Route registry
│       ├── middleware/
│       ├── database/seeders/
│       ├── templates/        # Email templates
│       ├── constants/
│       ├── helpers/
│       └── utils/
│
└── README.md
```

## Getting started

### Prerequisites

- Node.js 20.19+, 22.13+ or 24+
- npm
- MongoDB (local or Atlas)
- A Cloudinary account
- SMTP credentials for email

### 1. Clone the repository

```bash
git clone <repository-url> cartloom
cd cartloom
```

### 2. Start the API

```bash
cd backend
npm install
# .env file create kore nicher variables gula boshan
npm run dev
```

### 3. Seed initial data (optional)

Run from the `backend` folder:

```bash
node src/database/seeders/admin.seeder.js
node src/database/seeders/category.seeder.js
```

### 4. Start the storefront

Open a new terminal in the root folder:

```bash
cd frontend
npm install
npm run dev
```

### 5. Start the admin panel

Open another terminal in the root folder:

```bash
cd admin-panel
npm install
npm run dev -- -p 3001
```

## Environment variables

Never commit real values.

`backend/.env`

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/cartloom

JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:3000
ADMIN_URL=http://localhost:3001

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
```

`frontend/.env.local` and `admin-panel/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Scripts

| App                   | Command         | Description                         |
| --------------------- | --------------- | ----------------------------------- |
| backend               | `npm run dev`   | Start with nodemon                  |
| backend               | `npm start`     | Start for production                |
| backend               | `npm test`      | Run tests with the Node test runner |
| backend               | `npm run lint`  | Lint `src`                          |
| frontend, admin-panel | `npm run dev`   | Start the development server        |
| frontend, admin-panel | `npm run build` | Create a production build           |
| frontend, admin-panel | `npm start`     | Serve the production build          |

## Architecture notes

Each backend feature lives in `src/modules/<feature>`, with files split by responsibility as needed:

```text
routes -> validation -> controller -> service -> model
```

- **routes** define endpoints and attach middleware
- **validation** holds Zod schemas
- **controller** handles the request and response
- **service** holds business logic
- **model** defines the Mongoose schema

In both Next.js apps, `app/` handles routing, `sections/` composes pages, `components/` holds reusable UI and `services/` talks to the API.

## Security

- Keep `.env` files and `logs/` out of Git
- Use a strong, unique `JWT_SECRET` in production
- Allow only the storefront and admin domains in CORS
- Change any seeded admin password after the first login
- Calculate prices, discounts and stock on the server, never from client input
