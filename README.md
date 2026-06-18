# AI & Robotics Summer Workshop

A production-ready landing page for an online AI & Robotics summer workshop (ages 8–14), built with **React**, **TypeScript**, **Tailwind CSS**, and an **Express.js** backend.

## Features

- Premium responsive hero section with gradients and glassmorphism
- Workshop details cards with icons
- Learning outcomes grid
- FAQ accordion (6 questions)
- Registration form with validation, loading state, and success message
- Express API: `POST /api/enquiry`
- Loading skeletons, smooth scroll navigation, SEO meta tags

## Project Structure

```
GEMA/
├── client/                          # React frontend (Vite + TypeScript + Tailwind)
│   ├── public/
│   ├── src/
│   │   ├── api/                     # API integration
│   │   │   └── enquiry.ts
│   │   ├── components/
│   │   │   ├── Hero/
│   │   │   ├── WorkshopDetails/
│   │   │   ├── LearningOutcomes/
│   │   │   ├── FAQ/
│   │   │   ├── RegistrationForm/
│   │   │   ├── Footer/
│   │   │   ├── Navbar/
│   │   │   └── ui/
│   │   │       └── Skeleton.tsx
│   │   ├── data/
│   │   │   └── constants.ts
│   │   ├── hooks/
│   │   │   └── useScrollTo.ts
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── vercel.json
│
└── server/                          # Express backend
    ├── src/
    │   ├── routes/
    │   │   └── enquiry.ts
    │   ├── middleware/
    │   │   └── errorHandler.ts
    │   ├── validators/
    │   │   └── enquiryValidator.ts
    │   ├── types/
    │   └── index.ts
    └── render.yaml
```

## Installation

### Prerequisites

- Node.js 18+ and npm

### 1. Install frontend dependencies

```bash
cd client
npm install
```

### 2. Install backend dependencies

```bash
cd ../server
npm install
```

### 3. Environment variables

**Client** (`client/.env`):

```env
# Leave empty for dev (uses Vite proxy). Set to Render URL in production.
VITE_API_URL=https://your-api.onrender.com
```

**Server** (`server/.env`):

```env
PORT=5000
CLIENT_URL=http://localhost:5173
```

## Running Locally

Open two terminals:

**Terminal 1 — Backend:**

```bash
cd server
npm run dev
```

Server starts at `http://localhost:5000`

**Terminal 2 — Frontend:**

```bash
cd client
npm run dev
```

Frontend starts at `http://localhost:5173` with API proxied to the backend.

## API Reference

### `POST /api/enquiry`

**Request body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210"
}
```

**Success (201):**

```json
{
  "success": true,
  "message": "Enquiry submitted successfully. We will contact you shortly."
}
```

**Validation error (400):**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": "Invalid email format"
  }
}
```

### `GET /api/health`

Health check for monitoring.

## Build for Production

```bash
# Frontend
cd client
npm run build

# Backend
cd ../server
npm run build
```

## Deployment

### Frontend — Vercel

1. Push the repo to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Set **Root Directory** to `client`.
4. Framework preset: **Vite**.
5. Add environment variable:
   - `VITE_API_URL` = your Render backend URL (e.g. `https://ai-robotics-api.onrender.com`)
6. Deploy.

The included `vercel.json` handles SPA routing.

### Backend — Render

1. Push the repo to GitHub.
2. Create a new **Web Service** on [Render](https://render.com).
3. Connect your repo and set **Root Directory** to `server`.
4. Configure:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Environment:** Node
5. Add environment variables:
   - `CLIENT_URL` = your Vercel frontend URL (e.g. `https://your-app.vercel.app`)
   - `NODE_ENV` = `production`
6. Deploy.

Alternatively, use the included `render.yaml` for Blueprint deployment.


## Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Frontend | React 18, TypeScript    |
| Styling  | Tailwind CSS 3          |
| Build    | Vite 5                  |
| Backend  | Express 4, TypeScript   |
| Security | Helmet, CORS            |

