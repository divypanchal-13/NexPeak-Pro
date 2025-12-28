# NexPeak - Stock Trading Platform

NexPeak is a full-stack stock trading application inspired by Zerodha. It features a modern landing page, user authentication, and a real-time trading dashboard with "Smart Selling" logic that calculates stock holdings dynamically.

## 📂 Project Structure

The project is divided into three main components:

1.  **Backend (`/backend`)**: Node.js & Express server connected to MongoDB. Handles API requests, authentication, and database operations.
2.  **Frontend (`/frontend`)**: The main landing page, user signup/login interface, and product pages. Built with React & Vite.
3.  **Dashboard (`/dashboard`)**: The trading interface (Watchlist, Holdings, Positions, Buy/Sell windows). Built with React & Vite.

*(Note: The Dashboard and Frontend are currently running as separate micro-apps but are designed to be integrated.)*

## 🚀 Quick Start Guide

To run the entire application, you need to open **3 separate terminals**.

### Terminal 1: Backend
```bash
cd backend
npm install
npm start
```
*Runs on http://localhost:3000*

### Terminal 2: Frontend (Landing & Auth)
```bash
cd frontend
npm install
npm run dev
```
*Runs on http://localhost:5173*

### Terminal 3: Dashboard (Trading UI)
```bash
cd dashboard
npm install
npm run dev
```
*Runs on http://localhost:5174 (or next available port)*

## full Directory Structure
  
```text
NexPeak Vite
├─ backend
│  ├─ .env
│  ├─ index.js
│  ├─ model
│  └─ schemas
│
├─ dashboard
│  ├─ index.html
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ public
│  ├─ README.md
│  └─ src
│
└─ frontend
   ├─ index.html
   ├─ package-lock.json
   ├─ package.json
   ├─ public
   │  └─ images
   ├─ README.md
   └─ src
      ├─ App.jsx
      ├─ assets
      ├─ index.css
      ├─ landing_page
      │  ├─ about
      │  ├─ Footer.jsx
      │  ├─ home
      │  ├─ Navbar.jsx
      │  ├─ NotFound.jsx
      │  ├─ OpenAccount.jsx
      │  ├─ pricing
      │  ├─ products
      │  ├─ signup
      │  └─ support
      └─ main.jsx
```