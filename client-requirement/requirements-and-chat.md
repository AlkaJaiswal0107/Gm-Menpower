# Client Requirements & Chat Archive — GW Manpower

- **Client Handle**: `benjngo777`
- **Company / Brand**: GW Manpower ("Connecting Talent to Opportunity")
- **Reference Demo Site**: `https://hcm-demo.softwaredemolive.live`
- **Existing Client Website**: `https://gwmanpower.ph/`

---

## 1. Core Functional Requirements

1. **Admin — Locations Section**:
   - Add **Locations** section (similar to Departments), because employees are deployed across different scattered client locations.
   - Each employee should be assigned to a specific location.
2. **Admin — Employee Docs, Required Fields & Custom Fields**:
   - **Employee Docs** should be added by Admin (during Add Workspace User).
   - Ability to configure which fields are required when adding an employee.
   - Ability to create **Custom Fields**.
3. **Removals**:
   - Remove **Payroll Center**, **Holidays**, **Benefits**, and **Billings** (no payroll needed).
   - Under **HR Manager**, remove the entire **Recruitment Pipeline and Hiring** section.
4. **Admin Level Visibility & Attendance Monitoring**:
   - Admin level should be able to view all sections including **Attendance Monitoring**.
   - **App-based Attendance Tracking / Monitoring** with:
     - Geofencing / Geo-tagging
     - Timestamp
     - Photo proof
     - Filterable by **Location**.
5. **HR & Dashboard**:
   - Basic HR functions (document storage, employee info, etc.).
   - Dashboard with relevant information.
6. **Landing Page**:
   - Create a nicer landing page using the content from `https://gwmanpower.ph/`.

---

## 2. Technical & Hosting Constraints

- Scale: Manpower provider with **100+ employees**, scaling up monthly.
- Server notes from initial inquiry:
  - Initial constraint mentioned PHP & MySQL (no cPanel), phpMyAdmin credentials for DB setup.
  - Later discussion (Nov 29): Hostinger **Ubuntu 26.04 LTS** empty VPS (no extra add-ons; full setup handled by team).
- Branding asset: `gw final logo.jfif` (saved in this folder as [gw-final-logo.jpg](file:///d:/list  KT/Gm-Menpower/client-requirement/gw-final-logo.jpg)).

---

## 3. Verbatim Chat Transcript

**Initial Requirements Message:**
> Hi, I have been looking at the demo sites you sent. So far I like this one:
> https://hcm-demo.softwaredemolive.live
>
> Can you do the following changes:
> - Admin: Add section: Locations - Because our employees will be deployed in different locations (similar to Departments section)
> - Employee Docs - should be added by admin (during add workspace user). If possible to configure what fields to require when adding an employee. Create custom fields
> - Remove: Payroll Center, Holidays, Benefits, Billings
> - Remove: Under HR Manager, no need for the entire Recruitment Pipeline and hiring
> - Admin level: Should be able to view all sections including attendance monitoring
> - Attendance monitoring app (with geofence, etc.) - Attendance monitoring should be filterable by location

**benjngo777 — Nov 25, 4:13 PM:**
> Hello, we are a manpower provider with 100+ employees but continuing to scale up on a monthly basis.
>
> I am looking for a HR management and attendance system that has the following:
> 1. Basic HR functions (document storage, employee info, etc.)
> 2. Each employee should be assigned into a specific location, because our clients are scattered.
> 3. Dashboard with relevant inforation
> 4. App based attendance tracking (with geo tagging, timestamp, and photo proof)
> 5. no payroll needed
>
> Some constraints:
> 1. Our server runs on PHP and Mysql, we don't have cpanel.
> 2. I cannot give the ftp logins, I can receive the file from you then I will upload it on my side. For mysql PHP myadmin, I can give the login credentials for the setup of the databae.
>
> Please let me know if you are interested
> thank you for giving us work opportunities

**benjngo777 — Nov 29, 9:32 AM:**
> Accepted, I will send you hostinger login in a few minutes

**Kiaan tech — Nov 29, 9:33 AM:**
> share details like if you have logo and colour so share or if you have name only my designer will design l9go also
> ok sir
> pls share

**benjngo777 — Nov 29, 9:33 AM:**
> 1 File: `gw final logo.jfif` (1.96 MB)

**benjngo777 — Nov 29, 9:34 AM:**
> https://gwmanpower.ph/
> This is our current website, can you also make me a nicer landing page? Just use the content that is currently on the page
> I will use Ubuntu in hostinger right?
> Is it 26.04 Lts?

**Kiaan tech — Nov 29, 9:44 AM – 9:45 AM:**
> yes sir
> good
> also don't purches extra add on
> only empty vps rest we setup all

**benjngo777 — Nov 29, 9:57 AM:**
> 1 File (Logo)
> https://gwmanpower.ph/
> This is our current website, can you also make me a nicer landing page? Just use the content that is currently on the page
