# Driver Payments System

A simple web application built using **Next.js (App Router)** to manage drivers, trips, and payments.

## 🚀 Features

- Home page with system overview
- Dashboard with summary cards:
  - Total Drivers
  - Total Payments
  - Pending Payments
- Drivers page with trip and payment details
- Payments page showing payment status
- Reusable Navbar across all pages
- Clean and responsive UI

## 🛠 Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS

## 📁 Project Structure

app/
- page.tsx (Home)
- layout.tsx (Navbar layout)
- dashboard/page.tsx
- drivers/page.tsx
- payments/page.tsx
- components/Navbar.tsx

## ▶️ How to Run the Project

```bash
npm install
npm run dev

# Driver Payments System

A simple web application built with Next.js to manage drivers, trips, and payments.

## Features
- Dashboard showing total drivers, total payments, and pending payments
- Drivers page listing trips, earnings, and payment status
- Payments page showing payment history
- Simple navigation bar for easy access
- Clean and responsive UI

## Tech Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS

## How to Run the Project

1. Clone the repository
2. Install dependencies:
   npm install
3. Start the development server:
   npm run dev
4. Open browser at:
   http://localhost:3000

## Notes
- Data is static and stored locally
- UI kept simple as per assignment requirements

## Assignment Overview

This project was developed as part of a frontend assignment to demonstrate:
- Page routing using Next.js App Router
- Component-based UI design
- Data presentation using tables and dashboards
- Clean and readable UI

## Assumptions

- Data is static and stored locally (no backend/API required)
- Payment status is shown as Paid or Pending
- Dashboard values are derived from driver and payment data

## Future Improvements

- Connect backend API for real-time data
- Add authentication for admin access
- Enable payment status updates
- Add charts for better analytics

## 📊 Sample Data (Static)

This project uses static mock data to simulate:
- Driver trip counts
- Total payable amounts
- Payment status (Paid / Pending)

No backend or database is used as per assignment scope.

## 📝 Notes

- This project is created as part of a company technical assessment.
- Focus was on clean structure, clarity, and usability.
- Can be easily extended with backend APIs and authentication.
