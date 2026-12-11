# Airbnb Full-Stack Clone

A full-stack property rental and booking platform built with **React**, **Node.js**, **Express.js**, **MongoDB**, and **JWT authentication**, plus a companion **Python Streamlit** API client.

**Live Demo:** [airbnb-tau-vert.vercel.app](https://airbnb-tau-vert.vercel.app/)

---

## Problem Statement

Short-term rental marketplaces require separate workflows for guests (searching properties by category/price/capacity, leaving reviews, and managing bookings) and hosts (publishing listings, managing reservations, and requesting property services). This project implements both portals backed by a unified Express/Mongoose REST API.

---

## Implemented Features

- **Guest Discovery & Booking:** Browse and filter stays by category, price, and guest capacity; view property details, reviews, and reserve dates (`MyTripsPage`).
- **Host Dashboard:** Create, edit, and delete property listings and track incoming guest reservations (`HostDashboardPage`, `CreateListingPage`).
- **Owner Services Hub:** Submit and monitor property maintenance/concierge service requests (`OwnerServicesPage`).
- **Authentication & Demo Mode:** JWT + `bcryptjs` authentication (`guest@airbnb.com` / `host@airbnb.com`). Includes an in-memory / client-side fallback layer so the Vercel serverless preview stays interactive even without an external MongoDB cluster attached.
- **Dark / Light Theme:** Persistent theme toggle across all views.
- **Companion Streamlit Client (`streamlit/app.py`):** Alternative Python frontend consuming the same Express REST API.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18 (Vite), React Router, Axios, Lucide Icons, Context API |
| **Backend** | Node.js, Express.js, Mongoose (with `mongodb-memory-server` local fallback) |
| **Auth** | JSON Web Tokens (`jsonwebtoken`), `bcryptjs` |
| **Secondary UI** | Python, Streamlit (`streamlit/app.py`) |
| **Deployment** | Vercel (`api/index.js` serverless entry + `vercel.json`) |

---

## API Endpoints

| Resource | Endpoints |
| :--- | :--- |
| **Health** | `GET /api/health` |
| **Auth** | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` |
| **Listings** | `GET /api/listings`, `GET /api/listings/:id`, `GET /api/listings/host/my-listings`, `POST /api/listings`, `PUT /api/listings/:id`, `DELETE /api/listings/:id` |
| **Bookings** | `POST /api/bookings`, `GET /api/bookings/my-trips`, `GET /api/bookings/host-reservations`, `DELETE /api/bookings/:id` |
| **Reviews** | `GET /api/reviews/listing/:listingId`, `POST /api/reviews` |
| **Owner Services** | `POST /api/owner-services/request`, `GET /api/owner-services/my-requests`, `GET /api/owner-services/analytics` |

---

## Folder Structure

```text
airbnb/
├── api/
│   └── index.js                # Vercel serverless Express wrapper
├── backend/
│   ├── middleware/auth.js      # JWT verification middleware
│   ├── models/                 # User, Listing, Booking, Review, OwnerServiceRequest
│   ├── routes/                 # auth, listings, bookings, reviews, ownerServices
│   ├── seed.js                 # Sample listings & user seeder
│   └── server.js               # Express app + MongoDB / MemoryServer connection
├── frontend/
│   ├── src/
│   │   ├── components/         # Header, Footer, Categories, ListingCard, AuthModal, SearchModal
│   │   ├── context/            # AuthContext, ThemeContext
│   │   ├── data/               # fallbackListings.js
│   │   └── pages/              # Home, ListingDetail, CreateListing, HostDashboard, MyTrips, OwnerServices
│   └── vite.config.js
├── streamlit/
│   ├── app.py                  # Python Streamlit client
│   ├── api_client.py
│   └── requirements.txt
├── .env.example
├── vercel.json
└── package.json
```

---

## Installation & Running Locally

### 1. Clone and Install Dependencies
```bash
git clone https://github.com/harshitp21/airbnb.git
cd airbnb
npm run install:all
```

### 2. Configure Environment Variables
Create a `.env` file in the project root (see `.env.example`):
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/airbnb_clone
JWT_SECRET=your_jwt_secret_key
```
> If local MongoDB is not running, `backend/server.js` attempts to start `mongodb-memory-server` automatically for local development.

### 3. Run the App
```bash
# Run Express API (port 5000) + React Vite client (port 3000)
npm run dev
```

*(Optional)* Run the companion Streamlit client while the backend is running:
```bash
npm run streamlit
```

---

## Future Improvements

- Remove client-side auth fallback in production mode and require a configured `MONGODB_URI` + `JWT_SECRET`.
- Add date-overlap validation on bookings and automated backend integration tests.
