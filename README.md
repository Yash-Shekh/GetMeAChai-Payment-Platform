# ☕ Get Me A Chai — Creator Donation Platform

## Overview

**Get Me A Chai** is a full-stack creator support platform where users can financially support their favorite creators through secure online payments.
The application implements OAuth authentication, session management, and payment processing while providing creators with a personalized dashboard to manage donations.

This project focuses on real-world full-stack concepts such as authentication flow, backend validation, and frontend–backend synchronization.

---

## Features

* GitHub OAuth authentication using NextAuth
* Secure session-based authentication
* Creator dashboard with dynamic routing
* Donation system with payment integration
* User profile management
* Leaderboard and donation tracking
* Responsive UI design
* Persistent user sessions using cookies

---

## Tech Stack

### Frontend

* Next.js
* React
* Tailwind CSS

### Backend

* Next.js API Routes
* Node.js
* NextAuth Authentication

### Database

* MongoDB

### Authentication & Payments

* GitHub OAuth Provider
* Session Tokens (NextAuth)
* Razorpay Payment Integration

---

## Authentication Flow

1. User clicks **Login with GitHub**
2. Redirected to GitHub OAuth authorization page
3. GitHub returns callback after successful login
4. NextAuth creates a secure session token
5. Session stored and verified using server-side secret
6. Authenticated user gains access to dashboard and payment pages

---

## Architecture

* Client requests handled via Next.js frontend
* API routes manage authentication and payment logic
* MongoDB stores users, sessions, and donation data
* Server validates sessions before protected route access

Frontend → API Routes → Database → Response → UI Update

---

## Screenshots

(Add screenshots here)

* Home Page
![Homepage](public/S.S/home.jpeg)

* Creator Dashboard
![Dashboard](public/S.S/dashboard.jpeg)

* Profile Page
![Profile](public/S.S/profile.jpeg)

* Donation Page
![Donation](public/S.S/donation.jpeg)


---

## Live Demo

🔗 Live Website: (https://get-me-a-chai-payment-platform.vercel.app/)

---

## Installation

```bash
git clone https://github.com/Yash-Shekh/GetMeAChai-Payment-Platform.git
cd get-me-a-chai
npm install
npm run dev
```

Create a `.env.local` file:

```
GITHUB_ID=
GITHUB_SECRET=
NEXTAUTH_SECRET=
MONGODB_URI=
RAZORPAY_KEY_ID=
RAZORPAY_SECRET=
```

---

## Challenges & Fixes

* Fixed session duplication issue when updating username that broke linked donation data
* Handled OAuth callback synchronization with database records
* Solved CORS and authentication validation issues during deployment
* Ensured secure session handling using HTTP-only cookies

---

## Key Learnings

* Implementing OAuth authentication in production-style apps
* Managing session synchronization between authentication and database
* Understanding async request flow and API debugging
* Secure payment verification workflow
* Full-stack debugging across frontend and backend

---

## Future Improvements

* Email notifications for donations
* Creator analytics dashboard
* Multi-provider authentication (Google, GitHub)
* Improved payment history filtering

---

## Author

**Yash Shekh**
Full Stack Web Developer

GitHub: (https://github.com/Yash-Shekh)

Portfolio: (https://portfolio-five-roan-2czwexom59.vercel.app/)
