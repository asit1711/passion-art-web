# Artist Gallery Platform

A full-stack website for an artist to showcase and sell artwork online, accept contact inquiries, and upload new products live.

## What is implemented

- Modern React storefront with attractive UI and mobile responsiveness
- Pages: `Home`, `About`, `Services`, `Contact`
- Artwork catalog browsing with search and category filters
- Direct order placement from product cards (ecommerce flow)
- PostgreSQL-backed data model for artworks, orders, and contact messages
- Contact form that stores messages and sends email notifications
- Order confirmation and admin notification email templates
- Admin upload portal to publish new artworks live (`/admin/upload`)

## Tech stack

Core stack requested:

- React (frontend)
- Node.js + Express (backend)
- PostgreSQL (database)

Additional tech used:

- Vite (React build tooling)
- Axios (frontend API client)
- React Router (frontend routing)
- Multer (image upload handling)
- Nodemailer (email sending)
- Docker Compose (local PostgreSQL provisioning)
- Helmet, CORS, Morgan (API security/logging middleware)

## Project structure

```txt
ArtGallery/
  frontend/          # React app
  backend/           # Node.js API
    sql/init.sql     # DB schema + seed data
    uploads/         # Uploaded artwork images
  docker-compose.yml # PostgreSQL service
```

## Local setup

1. Install dependencies:

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

2. Start PostgreSQL:

```bash
docker compose up -d
```

3. Configure environment files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

4. Update these values in `backend/.env`:

- `DATABASE_URL`
- `ADMIN_UPLOAD_KEY`
- `OWNER_EMAIL`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`

5. Start backend and frontend together:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

## Key routes

Frontend:

- `/` Home (artwork listing + order modal)
- `/about`
- `/services`
- `/contact`
- `/admin/upload` (upload new artwork)

Backend API:

- `GET /api/health`
- `GET /api/artworks`
- `GET /api/artworks/:id`
- `POST /api/orders`
- `POST /api/contact`
- `POST /api/admin/artworks` (requires `x-admin-key`)
- `GET /api/admin/artworks` (requires `x-admin-key`)
- `GET /api/admin/orders` (requires `x-admin-key`)

## Email flow

Contact form:

- Receiver template: sent to `OWNER_EMAIL`
- Sender template: acknowledgement sent to visitor email

Order placement:

- Receiver template: order alert to `OWNER_EMAIL`
- Sender template: order confirmation to buyer email

If SMTP values are not configured, API continues to work and logs email actions as skipped.

## GitHub push (repo not yet created)

Since you have not created a GitHub repo yet, run:

```bash
git init
git add .
git commit -m "Initial artist gallery platform"
```

Then create a new empty repository on GitHub and run:

```bash
git remote add origin <YOUR_GITHUB_REPO_URL>
git branch -M main
git push -u origin main
```

