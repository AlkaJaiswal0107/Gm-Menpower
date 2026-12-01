# Product Requirements Document (PRD) — GW Manpower / PeopleSite

## 1. Purpose
Provide a multi-role Workforce & Attendance Management platform tailored for manpower agencies deploying staff across multiple client sites.

## 2. User Roles & Capabilities
| Role | Primary Responsibilities |
| :--- | :--- |
| `SUPERADMIN` | Platform-level organization management, pricing plans, feature entitlements, global users, system health & audit logs. |
| `ADMIN` | Organization setup, Departments, **Locations (with GPS & geofence radius)**, Employees (custom fields & documents), Roles & Permissions, Shifts, Overtime, Attendance Monitoring, Compliance, Resignations, Reimbursements, Workflows, Backups. |
| `HR` | Onboarding, Offboarding & Exit Clearance, Leave & Ticket Approvals, Reports, Messages. |
| `MANAGER` | Team roster, Team Attendance Review, Leave Approvals, KPI Tracking, Tasks, Performance Reviews, Team Resignations & Reimbursements. |
| `EMPLOYEE` | Self-service Dashboard, Profile, **Geo-Tagged Attendance (Clock-In/Out + Photo Proof)**, Leave Requests, Documents Vault, Performance Goals, Help Desk, Compliance Acknowledgements, Resignation. |
| `CANDIDATE` | Job browsing, Applications, Interviews, Offers, Profile & Notifications (when recruitment module is enabled). |

## 3. Core Functional Modules
1. **Authentication & Security**: Email/password login, JWT sessions, forgot/reset password tokens, role-based access control, and audit logging.
2. **Site & Location Deployment**: Client sites with address, `latitude`, `longitude`, and `geofenceRadiusMeters`.
3. **Geo-Tagged Attendance**: Haversine distance verification (`Inside Geofence` / `Outside Geofence`), timestamp, and photo proof upload, filterable by location.
4. **Employee Profiles & Document Vault**: Configurable required fields, custom JSON fields, and categorized file uploads (`PDF`, `JPG`, `PNG`, `DOCX`, `XLSX`, `CSV`).
5. **Workflows, Leaves & Helpdesk**: Multi-stage approval workflows, leave balance tracking, and ticket messaging threads.

## 4. Non-Functional Requirements
- **API Architecture**: Node.js + Express REST API (`/api/*`) with Zod validation, Helmet, CORS allowlist, and rate limiting.
- **Database**: MySQL via Prisma ORM with foreign-key constraints, indexes, and zero hardcoded/mock data in production paths.
