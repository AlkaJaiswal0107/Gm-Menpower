# Client Requirements — GW Manpower (`benjngo777`)

- **Reference Demo**: `https://hcm-demo.softwaredemolive.live`
- **Existing Website**: `https://gwmanpower.ph/`
- **Branding**: GW Manpower ("Connecting Talent to Opportunity") — Logo: `client-requirement/gw-final-logo.jpg`
- **Full Chat Archive**: `client-requirement/requirements-and-chat.md`

## Functional Requirements
1. **Locations Management (Admin)**:
   - Dedicated **Locations** section (similar to Departments) for scattered client deployment sites.
   - Every employee is assigned to a specific client location.
2. **Employee Documents & Configurable Fields (Admin)**:
   - Admin can upload/attach **Employee Docs** when adding a workspace user.
   - Admin can configure which employee fields are required (`fieldConfig`).
   - Admin can create and manage **Custom Fields** (`customFields`).
3. **Attendance Monitoring (Admin & App)**:
   - App-based attendance check-in/out with **geo-tagging (GPS + geofence)**, **timestamp**, and **photo proof**.
   - Admin can view all sections including **Attendance Monitoring**, filterable by **Location**.
4. **Basic HR & Role Dashboards**:
   - Document storage, employee info, leave approvals, and relevant role dashboards.
5. **Module Removals Requested**:
   - Remove **Payroll Center**, **Holidays**, **Benefits**, and **Billings** (no payroll needed).
   - Remove **Recruitment Pipeline & Hiring** under HR Manager.
6. **Landing Page**:
   - Redesigned landing page using existing content from `https://gwmanpower.ph/`.

## Infrastructure & Deployment Constraints
- Scale: 100+ employees, growing monthly.
- Hosting: Hostinger empty VPS running **Ubuntu 26.04 LTS** with MySQL / phpMyAdmin (no cPanel, no extra add-ons).
