# 🏢 Building Management System

**🔗 Live Site:** [https://fir-auth-195ec.web.app/](https://fir-auth-195ec.web.app/)
**🔗 Backend:** [https://github.com/Programming-Hero-Web-Course4/b11a12-server-side-sk-nahid/](https://github.com/Programming-Hero-Web-Course4/b11a12-server-side-sk-nahid/)

A full-featured web application to manage a **single apartment building**, built for users, tenants (members), and admins. This system handles apartment listings, rent agreements, payments, announcements, and coupons — with secure authentication, responsive design, and real-time data management.

---

## 🚀 Features

### ✅ General
- Responsive layout for desktop, tablet, and mobile
- Beautiful homepage with automatic banner slider, building details, and location map
- Secure login/register with Firebase (Email/Password & Google)
- Protected route access based on user role (User, Member, Admin)

### 👤 User Role
- View apartment listings (with pagination and search by rent range)
- Apply for apartment agreement (one per user)
- View profile and building announcements

### 👥 Member Role (Tenant)
- Access full dashboard
- View agreement info and announcements
- Submit rent payment via Stripe
- Apply coupons for discounts
- View detailed payment history

### 🛠️ Admin Role
- Dashboard with apartment/member/user stats
- Manage members (promote/demote roles)
- Handle agreement requests (accept/reject)
- Post announcements
- Create/manage discount coupons

### 🧠 Bonus Features
- Admin analytics with percentages (available vs unavailable rooms)
- Admin can disable/enable coupons
- Firebase Admin SDK used for backend role verification
- Error-free deployment with environment-secured credentials

---

## 💻 Tech Stack

### Frontend:
- React + Vite
- Tailwind CSS + DaisyUI
- React Router DOM
- TanStack React Query
- Firebase Auth
- React Hook Form 
- Stripe (Client-side)
- React Toastify & SweetAlert2
- Framer Motion (Animation)
- Leaflet (Map Integration)

### Backend:
- Node.js + Express
- MongoDB + Mongoose
- Firebase Admin SDK (Token Verification)
- Stripe (Server-side)
- CORS, Dotenv

---

## 📁 Folder Structure Overview

```
/client
  ├── src/
  │   ├── components/
  │   ├── pages/
  │   ├── layouts/
  │   ├── hooks/
  │   ├── services/
  │   └── contexts/

/server
  ├── controllers/
  ├── routes/
  ├── models/
  ├── middlewares/
  └── utils/
```

---

## 🔒 Security & Deployment

- ✅ Firebase & MongoDB credentials secured using `.env`
- ✅ Domain added to Firebase for auth
- ✅ Protected routes reload without errors
- ✅ CORS handled correctly for production
- ✅ 100% functional deployment on both client and server

---

## 📝 Project Purpose

> To simulate a real-world building/apartment management system where different roles (user, tenant, admin) interact with the system using secure, scalable, and user-friendly interfaces — showcasing full-stack capabilities in a single deployed project.

