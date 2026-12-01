# Application Wireframes & Navigation Map — GW Manpower / PeopleSite

## 1. Public & Auth Flow
```text
/login ──► [Email + Password + Demo Quick-Login]
   ├──► Forgot Password ──► Token Verification ──► Reset Password
   ├──► /signup (Candidate Registration)
   ├──► /register-organization (Tenant Onboarding)
   └──► /book-demo (Public Demo Request)
```

## 2. Role Dashboards & Screen Hierarchy

### Admin (`/admin/*`)
- **Dashboard** (`/admin/dashboard`): Workforce & site KPI cards, quick actions.
- **Organization & Structure**: `/admin/org`, `/admin/departments`, `/admin/locations` (Site GPS + Geofence Radius), `/admin/org-chart`.
- **Workforce**: `/admin/users` (Search, Role/Location filters, Add User Modal with Required/Custom Fields & Document Upload).
- **Attendance & Time**: `/admin/attendance` (Location-filterable Geo-Attendance log table + Photo Proof preview), `/admin/shifts`, `/admin/overtime`.
- **Governance & Ops**: `/admin/compliance`, `/admin/resignations`, `/admin/reimbursements`, `/admin/workflows`, `/admin/audit`, `/admin/reports`, `/admin/backup`, `/admin/settings`.

### Employee (`/employee/*`)
- **Dashboard** (`/employee/dashboard`): Assigned Location card, Clock-In/Out status, Leave balance, Tasks.
- **Attendance** (`/employee/attendance`): GPS Geo-Tag check-in + Camera/Photo Proof + Attendance History table.
- **Self-Service**: `/employee/profile`, `/employee/leave` (Apply + Balance + History), `/employee/documents` (Upload/Download Vault), `/employee/performance`, `/employee/help` (Tickets), `/employee/compliance`, `/employee/resignation`.

### Manager (`/manager/*`) & HR (`/hr/*`) & SuperAdmin (`/superadmin/*`)
- **Manager**: `/manager/dashboard`, `/manager/team`, `/manager/attendance`, `/manager/approvals`, `/manager/kpi`, `/manager/tasks`, `/manager/reviews`, `/manager/resignations`, `/manager/reimbursements`, `/manager/reports`.
- **HR**: `/hr/dashboard`, `/hr/onboarding`, `/hr/offboarding`, `/hr/approvals`, `/hr/reports`, `/hr/messages`.
- **SuperAdmin**: `/superadmin/dashboard`, `/superadmin/organizations`, `/superadmin/subscriptions`, `/superadmin/pricing-plans`, `/superadmin/features`, `/superadmin/usage`, `/superadmin/users`, `/superadmin/audit-logs`, `/superadmin/settings`.
