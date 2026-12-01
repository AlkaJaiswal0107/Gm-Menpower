# AI Memory — GW Manpower / PeopleSite Project

## 1. Project Overview
- **Project**: GW Manpower / PeopleSite Workforce & Attendance Management System
- **Workspace**: `d:\list  KT\Gm-Menpower`
- **Frontend**: `frontend/` — React 19, Vite 6, Tailwind CSS 4, React Router DOM 7, Lucide Icons, Framer Motion
- **Backend**: `backend/` — Node.js (ES Modules), Express.js, Prisma ORM, MySQL (phpMyAdmin / XAMPP at `127.0.0.1:3306`, DB: `gm%20menpower-db`)
- **Client Archive**: `client-requirement/requirements-and-chat.md` & `client-requirement/gw-final-logo.jpg`

## 2. Current Implementation State
- **Database**: 45+ MySQL tables defined in `backend/prisma/schema.prisma`, SQL migration in `backend/prisma/migrations/0001_init/migration.sql`, and demo seed data (`Password@123`) in `backend/prisma/seed.js`.
- **Backend API**: Modular REST API mounted under `/api` (`auth`, `public`, `superadmin`, `admin`, `hr`, `manager`, `employee`, `candidate`, `payroll-config`, `reimbursements`, `workflows`, `notifications`, `settings`, `upload`, `backups`, `import`).
- **Frontend Integration**: `frontend/src/utils/apiService.js` + `frontend/src/utils/httpClient.js` configured via `VITE_API_URL=http://localhost:5000/api` (`frontend/.env`).
- **Auth & RBAC**: JWT authentication, `bcryptjs` password hashing, `PasswordResetToken` forgot/reset flow, and scoped permissions (`SUPERADMIN`, `ADMIN`, `HR`, `MANAGER`, `EMPLOYEE`, `CANDIDATE`) in `backend/src/utils/permissions.js`.

## 3. Key Client Priorities (from `client-requirement/requirements-and-chat.md`)
- Client (`benjngo777`) is a manpower provider with **100+ employees** scaling monthly.
- Core priorities: **Locations** (scattered client deployment sites), **Employee Docs & Custom Fields** managed by Admin, **App-based Geo-Tagged Attendance with Photo Proof & Location Filter**, **Basic HR & Dashboards**, and **Nicer Landing Page** from `https://gwmanpower.ph/`.
- Removals requested by client: Payroll Center, Holidays, Benefits, Billings, and HR Recruitment Pipeline / Hiring.
- Hosting target: Hostinger Ubuntu 26.04 LTS VPS.
