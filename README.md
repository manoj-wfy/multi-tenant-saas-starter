# 🏢 Multi-Tenant SaaS Starter (RBAC & JWT)

A full-stack SaaS starter application built with **Next.js**, **Node.js (Express)**, and **JWT Authentication**. It features a scalable **Role-Based Access Control (RBAC)** system with 4 distinct roles: SuperAdmin, Admin, Auditor, and Viewer.

## ✨ Features

- **JWT Authentication:** Secure login and registration using JSON Web Tokens.
- **Advanced RBAC:** Hierarchy-based permissions (SuperAdmin > Admin > Auditor > Viewer).
- **Protected Routes:** Dashboard is only accessible with a valid token.
- **Full-Stack Architecture:** Separate Next.js frontend and Express.js backend.

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Security:** JWT, bcryptjs, CORS

## 🧠 Role Permissions

- **SuperAdmin:** Absolute control. Can create Admins and manage platform settings.
- **Admin:** Manages users and creates Auditors/Viewers.
- **Auditor:** Read-only access to data and reports.
- **Viewer:** Basic read-only dashboard access.

## 💻 How to Run Locally

1. Clone the repo and run `npm install` in both root and `backend` folders.
2. Create `.env` in `backend`: `JWT_SECRET=your_secret`
3. Start backend: `cd backend && npm run dev`
4. Start frontend: `npm run dev`
5. Open `http://localhost:3000`

## 📂 Project Structure

- `/src` -> Next.js Frontend (App Router, React, Tailwind)
- `/backend` -> Node.js Express Server (JWT, bcrypt, API Routes)
