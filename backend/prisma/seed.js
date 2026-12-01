import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Password@123', 10);

  const enterprisePlan = await prisma.pricingPlan.upsert({
    where: { name: 'Enterprise' },
    update: {},
    create: {
      name: 'Enterprise',
      description: 'Complete manpower operations, geo-fenced attendance, and document vault.',
      maxEmployees: 5000,
      maxAdmins: 50,
      storageLimit: 500,
      aiCredits: 10000,
      supportLevel: 'Dedicated 24/7',
      isPopular: true,
      features: [
        'Location & Site Deployment',
        'Geo-Tagged Attendance & Photo Proof',
        'Employee Document Storage',
        'Custom Employee Fields',
      ],
      entitlements: [
        'attendance_leave',
        'shifts_calendars',
        'performance_kpi',
        'approval_workflows',
        'documents_vault',
        'support_tickets',
        'offboarding_exit',
        'advanced_reports',
        'audit_compliance',
        'backup_center',
      ],
    },
  });

  const org = await prisma.organization.upsert({
    where: { id: 'org-1' },
    update: {},
    create: {
      id: 'org-1',
      name: 'GW Manpower',
      industry: 'Manpower & Workforce Services',
      companySize: '100-500',
      country: 'United States',
      status: 'ACTIVE',
      plan: 'Enterprise',
      pricingPlanId: enterprisePlan.id,
      setupComplete: true,
    },
  });

  const deptOps = await prisma.department.upsert({
    where: { id: 'dept-3' },
    update: {},
    create: {
      id: 'dept-3',
      organizationId: org.id,
      name: 'Field Operations',
      code: 'OPS',
      head: 'Alice Cooper',
      description: 'On-site Client Manpower & Delivery',
      color: '#10b981',
    },
  });

  const locHub = await prisma.location.upsert({
    where: { id: 'loc-1' },
    update: {},
    create: {
      id: 'loc-1',
      organizationId: org.id,
      name: 'Downtown Client Hub',
      code: 'LOC-DCH',
      head: 'John Wick',
      address: '100 Pine Street, Suite 400',
      city: 'San Francisco',
      state: 'CA',
      country: 'United States',
      latitude: 37.7749,
      longitude: -122.4194,
      geofenceRadiusMeters: 250,
    },
  });

  const shift = await prisma.shift.upsert({
    where: { id: 'shift-1' },
    update: {},
    create: {
      id: 'shift-1',
      organizationId: org.id,
      name: 'General Day Shift',
      startTime: '09:00',
      endTime: '18:00',
      isDefault: true,
    },
  });

  const demoUsers = [
    { email: 'superadmin@hcm.ai', name: 'Platform SuperAdmin', role: 'SUPERADMIN', empId: 'SA-001', designation: 'Platform Architect' },
    { email: 'admin@hcm.ai', name: 'John Wick', role: 'ADMIN', empId: 'EMP-001', designation: 'Operations Director' },
    { email: 'hr@hcm.ai', name: 'Sarah Connor', role: 'HR', empId: 'EMP-002', designation: 'HR Operations Manager' },
    { email: 'manager@hcm.ai', name: 'Alice Cooper', role: 'MANAGER', empId: 'EMP-003', designation: 'Site Operations Supervisor' },
    { email: 'employee@hcm.ai', name: 'Bob Marley', role: 'EMPLOYEE', empId: 'EMP-004', designation: 'Field Operations Associate' },
  ];

  for (const u of demoUsers) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        email: u.email,
        passwordHash,
        name: u.name,
        role: u.role,
        organizationId: org.id,
        locationId: locHub.id,
        employeeProfile: {
          create: {
            employeeId: u.empId,
            fullName: u.name,
            designation: u.designation,
            departmentId: deptOps.id,
            locationId: locHub.id,
            shiftId: shift.id,
          },
        },
      },
    });
  }

  console.log('Seed completed successfully. Default password for demo users: Password@123');
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
