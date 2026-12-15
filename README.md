# 🌱 Bloomtrail — Campaign & Lead Tracker

**Grow every lead into a loyal customer.**

A modern, multi-tenant SaaS web application that helps small shops and local businesses manage leads, marketing campaigns, follow-ups and sales performance in one place.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.2-6DB33F?logo=springboot&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)

---

## 📌 Table of Contents
- [About Bloomtrail](#-about-bloomtrail)
- [Problem Statement](#-problem-statement)
- [Solution](#-solution)
- [Key Features](#-key-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Application Architecture](#-application-architecture)
- [Project Structure](#-project-structure)
- [Multi-Tenant Security](#-multi-tenant-security)
- [REST API](#-rest-api)
- [Getting Started](#-getting-started)
- [Demo Data](#-demo-data)
- [Current Limitations](#-current-limitations)
- [Roadmap](#-roadmap)
- [Author](#-author)

---

## 🛍️ About Bloomtrail

Bloomtrail is a full-stack CRM-style product for small businesses such as boutiques, marketing agencies, real estate agents and coaching centres.

Business owners receive enquiries from Instagram, WhatsApp, Facebook, phone calls and walk-ins. Bloomtrail brings all of them into one system so nothing is forgotten and every campaign can be measured.

## ❗ Problem Statement

Small businesses often track customers in notebooks, Excel sheets and chat apps. This causes:

- Lost customer details
- Missed follow-ups
- No idea which campaign brought the most customers
- No visibility of how many enquiries became sales
- Hours wasted on manual tracking

## 💡 Solution

```
Enquiry arrives → Add lead → Link to campaign → Schedule follow-up
        → Update status → Convert to sale → See results in reports
```

One dashboard shows what is working, who needs a call today, and where the marketing budget is paying off.

## ✨ Key Features

### 🔐 Authentication
- Business owner registration and login
- JWT authentication with BCrypt password hashing
- Protected frontend routes and protected backend APIs
- Profile and business settings

### 📊 Dashboard
- Total, new and converted leads
- Pending and overdue follow-ups
- Conversion rate and revenue won
- Campaign performance chart
- Monthly lead growth chart
- Recent activity feed and upcoming follow-ups

### 👥 Lead Management
- Add, edit and delete leads
- Search by name, email or phone
- Filter by status and source
- Fields: contact details, product interest, source, campaign, status, deal value, notes, follow-up date
- Statuses: New, Contacted, Qualified, Converted, Lost
- Paginated table

### 📣 Campaign Management
- Campaign cards with channel, budget, dates and progress
- Leads generated, cost per lead and conversion rate per campaign
- Create and edit campaigns

### 📈 Reports
- Conversion rate by campaign
- Leads by status and by source
- Leads and revenue by month
- Budget, revenue and ROI per campaign

### 🎨 UI / UX
- Responsive layout with sidebar and top navigation
- Earthy sage and terracotta theme
- Loading, empty and error states
- Works on desktop and mobile

## 📸 Screenshots

> Add screenshots here, for example `docs/dashboard.png`, `docs/leads.png`, `docs/reports.png`.

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, Tailwind CSS 3, React Router, Recharts, Lucide icons |
| Backend | Java 21, Spring Boot 4.2, Spring Web, Spring Data JPA, Hibernate |
| Security | Spring Security, JWT (jjwt), BCrypt, CORS configuration |
| Database | MySQL 8 |
| Build tools | Maven, npm |

## 🏗️ Application Architecture

```
 React (Vite)  ──HTTP/JSON + JWT──▶  Spring Boot REST API
                                          │
                              Controller → Service → Repository
                                          │
                                  Spring Data JPA / Hibernate
                                          │
                                        MySQL
```

All backend calls in the frontend live in one file (`frontend/src/api/client.js`), so the API layer is easy to change.

## 📂 Project Structure

```
bloomtrail/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/CampaignTracker/
│       │   ├── config/        SecurityConfig (JWT, CORS)
│       │   ├── controller/    Auth, Lead, Campaign, Demo
│       │   ├── entity/        User, Business, Lead, Campaign
│       │   ├── repository/    Spring Data JPA repositories
│       │   ├── security/      JwtService, JwtFilter, AuthContext
│       │   └── service/       LeadService, CampaignService, DemoDataService
│       └── resources/application.properties
└── frontend/
    ├── public/                logo, favicon, background art
    └── src/
        ├── api/client.js      all REST calls
        ├── components/        Layout, shared UI components
        ├── pages/             Auth, Dashboard, Leads, Campaigns, Reports, Settings
        ├── data/sample.js     offline sample data
        ├── lib.js             formatting and analytics helpers
        └── store.jsx          app state and data loading
```

## 🔒 Multi-Tenant Security

Bloomtrail is built so one business can never see another's data.

- Every lead and campaign belongs to a business (`business_id`).
- The business is read from the signed JWT on the server, never from the request body.
- All queries are filtered by the logged-in user's business.
- Passwords are hashed with BCrypt, and the password hash is never returned by the API.
- Secrets are read from environment variables.

## 🔌 REST API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account and business |
| POST | `/api/auth/login` | Log in, returns JWT |
| GET | `/api/auth/me` | Current user |
| PUT | `/api/users/me` | Update profile |
| GET / POST | `/api/leads` | List (search, status filter) / create |
| GET / PUT / DELETE | `/api/leads/{id}` | View / update / delete |
| PATCH | `/api/leads/{id}/status` | Change status |
| GET / POST | `/api/campaigns` | List / create |
| GET / PUT / DELETE | `/api/campaigns/{id}` | View / update / delete |
| POST | `/api/demo/seed?reset=false` | Load demo data |

All endpoints except register and login require `Authorization: Bearer <token>`.

## 🚀 Getting Started

### Prerequisites
- Java 21
- Node.js 18 or newer
- MySQL 8

### 1. Database
```sql
CREATE DATABASE campaign_tracker;
```

### 2. Environment variables
```powershell
# Windows PowerShell (reopen the terminal afterwards)
setx DB_PASSWORD "your-mysql-password"
setx JWT_SECRET "a-long-random-secret-of-at-least-32-characters"
```
Set your MySQL username in `backend/src/main/resources/application.properties`.

### 3. Run the backend
```bash
cd backend
./mvnw spring-boot:run
```
The API starts at `http://localhost:8080`. Tables are created automatically.

### 4. Run the frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### Frontend configuration
Create `frontend/.env` (see `.env.example`):

```
VITE_API_URL=http://localhost:8080
VITE_AUTH_API=true
```

Leave `VITE_API_URL` empty to run the frontend alone with built-in sample data.

## 🧪 Demo Data

Register a new account with **Start with demo data** ticked, or open **Settings → Demo data**.

It loads six months of activity for a clothing boutique:
- 8 campaigns (Instagram, Facebook Ads, Google Ads, WhatsApp, referral, in-store)
- About 90 leads with notes, product interest and deal values in ₹
- Converted sales, overdue follow-ups, monthly trends and campaign ROI

## 🗺️ Roadmap

- [ ] Follow-up module with notes and activity history
- [ ] Lead details page and Kanban pipeline board
- [ ] Dashboard and report endpoints with date filters and CSV export
- [ ] Team members and role-based access
- [ ] AI marketing assistant (message and campaign ideas, owner approval required)
- [ ] Email and WhatsApp reminders
- [ ] Subscription plans and payment gateway
- [ ] Backend and frontend tests
- [ ] Docker setup and production deployment

## 👩‍💻 Author

**Renu Sri J**
AI/ML | Web Development | Computer Vision

---

🌱 **Bloomtrail** — *Grow every lead into a loyal customer.*
