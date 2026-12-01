# Project Rules & Engineering Guidelines

## 1. Architecture & Code Integrity
- Keep `frontend/` (React + Vite) and `backend/` (Node.js + Express + Prisma + MySQL) cleanly separated.
- **Never** hardcode API URLs in frontend components; always use `VITE_API_URL` via `frontend/src/utils/httpClient.js` and `frontend/src/utils/apiService.js`.
- **Never** return dummy or hardcoded data in place of real database operations.
- Preserve existing UI routes, components, and layouts unless explicitly instructed to modify them.

## 2. Security & Database Rules
- Hash all passwords with `bcryptjs`; **never** return `passwordHash`, `JWT_SECRET`, or `DATABASE_URL` in any API response or commit `.env` files.
- Validate all incoming payloads with Zod (`backend/src/validators/*` + `validateBody`).
- Enforce JWT authentication (`authenticate`) and role-based access control (`authorizeRoles` / `resolveUserPermissions`) on all protected routes.
- Validate uploaded files by both MIME type and file extension (`backend/src/middlewares/upload.middleware.js`).
- Use Prisma ORM parameterized queries exclusively (no raw string-concatenated SQL).

## 3. Verification Before Completion
- Verify backend APIs (CRUD, auth, RBAC, validation, error handling) against MySQL.
- Verify `npm run build` in `frontend/` passes without errors after frontend edits.
- Keep `client-requirement/` as the single source of truth for client scope.
