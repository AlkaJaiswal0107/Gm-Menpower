import bcrypt from 'bcryptjs';
import { prisma } from '../../config/prisma.js';
import { asyncHandler, created, fail, ok } from '../../utils/apiResponse.js';
import { buildPaginationMeta, parsePagination } from '../../utils/pagination.js';
import { recordAuditLog } from '../../utils/auditLogger.js';
import { serializeAttendance, serializeUser } from '../../utils/serializers.js';

const getOrgId = (req) => req.user?.organizationId;

export const getDashboardStats = asyncHandler(async (req, res) => {
  const organizationId = getOrgId(req);
  const [totalEmployees, activeEmployees, totalDepartments, openPositions] = await Promise.all([
    prisma.user.count({ where: { organizationId, role: { not: 'CANDIDATE' } } }),
    prisma.user.count({ where: { organizationId, role: { not: 'CANDIDATE' }, isActive: true } }),
    prisma.department.count({ where: { organizationId } }),
    prisma.jobPost.count({ where: { organizationId, isActive: true } }),
  ]);
  return ok(res, { totalEmployees, activeEmployees, totalDepartments, openPositions });
});

export const getOrganization = asyncHandler(async (req, res) => {
  const org = await prisma.organization.findUnique({ where: { id: getOrgId(req) } });
  return ok(res, org);
});

export const updateOrganization = asyncHandler(async (req, res) => {
  const org = await prisma.organization.update({
    where: { id: getOrgId(req) },
    data: req.body,
  });
  return ok(res, org);
});

// Departments
export const getDepartments = asyncHandler(async (req, res) => {
  const departments = await prisma.department.findMany({
    where: { organizationId: getOrgId(req) },
    include: { _count: { select: { employees: true } } },
    orderBy: { name: 'asc' },
  });
  return ok(res, departments);
});

export const createDepartment = asyncHandler(async (req, res) => {
  const dept = await prisma.department.create({
    data: { ...req.body, organizationId: getOrgId(req) },
  });
  return created(res, dept);
});

export const updateDepartment = asyncHandler(async (req, res) => {
  const dept = await prisma.department.update({
    where: { id: req.params.id },
    data: req.body,
  });
  return ok(res, dept);
});

export const deleteDepartment = asyncHandler(async (req, res) => {
  await prisma.department.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

// Locations & Geofencing
export const getLocations = asyncHandler(async (req, res) => {
  const locations = await prisma.location.findMany({
    where: { organizationId: getOrgId(req) },
    orderBy: { name: 'asc' },
  });
  return ok(res, locations);
});

export const createLocation = asyncHandler(async (req, res) => {
  const loc = await prisma.location.create({
    data: { ...req.body, organizationId: getOrgId(req) },
  });
  return created(res, loc);
});

export const updateLocation = asyncHandler(async (req, res) => {
  const loc = await prisma.location.update({
    where: { id: req.params.id },
    data: req.body,
  });
  return ok(res, loc);
});

export const deleteLocation = asyncHandler(async (req, res) => {
  await prisma.location.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

// Users & Employees (with search, role/status/location filter, and pagination)
export const getAllUsers = asyncHandler(async (req, res) => {
  const { page, limit, skip, search } = parsePagination(req.query);
  const { role, status, locationId } = req.query;

  const where = {
    organizationId: getOrgId(req),
    ...(role ? { role: String(role).toUpperCase() } : {}),
    ...(status ? { status: String(status) } : {}),
    ...(locationId ? { locationId: String(locationId) } : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search } },
            { email: { contains: search } },
          ],
        }
      : {}),
  };

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        status: true,
        locationId: true,
        location: true,
        customFields: true,
        documents: true,
        employeeProfile: { include: { department: true, location: true, shift: true } },
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.user.count({ where }),
  ]);

  return ok(res, users.map(serializeUser), { pagination: buildPaginationMeta(total, page, limit) });
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await prisma.user.findFirst({
    where: { id: req.params.id, organizationId: getOrgId(req) },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      isActive: true,
      status: true,
      locationId: true,
      location: true,
      customFields: true,
      documents: true,
      employeeProfile: { include: { department: true, location: true, shift: true } },
      createdAt: true,
    },
  });
  if (!user) return fail(res, 'User not found', 404);
  return ok(res, serializeUser(user));
});

export const createUser = asyncHandler(async (req, res) => {
  const { email, password, name, role = 'EMPLOYEE', phone, designation, departmentId, locationId, employeeId, employmentType, baseSalary, customFields } = req.body;
  if (!email) return fail(res, 'Email is required', 400);

  const normalizedEmail = String(email).trim().toLowerCase();
  const exists = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (exists) return fail(res, 'User with this email already exists', 409);

  const passwordHash = await bcrypt.hash(password || 'Password@123', 10);
  const generatedEmpId = employeeId || `EMP-${Date.now().toString().slice(-5)}`;

  const user = await prisma.user.create({
    data: {
      email: normalizedEmail,
      passwordHash,
      name: name || normalizedEmail.split('@')[0],
      role: String(role).toUpperCase(),
      organizationId: getOrgId(req),
      locationId: locationId || null,
      customFields: customFields || {},
      employeeProfile: {
        create: {
          employeeId: generatedEmpId,
          fullName: name || normalizedEmail.split('@')[0],
          phone,
          designation: designation || 'Team Member',
          employmentType: employmentType || 'Full-time',
          baseSalary: Number(baseSalary) || 0,
          departmentId: departmentId || null,
          locationId: locationId || null,
        },
      },
    },
    include: { employeeProfile: { include: { department: true, location: true } } },
  });

  const { passwordHash: _ignored, ...safeUser } = user;
  return created(res, safeUser);
});

export const updateUser = asyncHandler(async (req, res) => {
  const { name, role, isActive, status, locationId, customFields, phone, designation, departmentId, employmentType, baseSalary } = req.body;

  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: {
      ...(name !== undefined ? { name } : {}),
      ...(role !== undefined ? { role: String(role).toUpperCase() } : {}),
      ...(isActive !== undefined ? { isActive } : {}),
      ...(status !== undefined ? { status } : {}),
      ...(locationId !== undefined ? { locationId } : {}),
      ...(customFields !== undefined ? { customFields } : {}),
      employeeProfile: {
        update: {
          ...(name !== undefined ? { fullName: name } : {}),
          ...(phone !== undefined ? { phone } : {}),
          ...(designation !== undefined ? { designation } : {}),
          ...(departmentId !== undefined ? { departmentId } : {}),
          ...(locationId !== undefined ? { locationId } : {}),
          ...(employmentType !== undefined ? { employmentType } : {}),
          ...(baseSalary !== undefined ? { baseSalary: Number(baseSalary) } : {}),
        },
      },
    },
    include: { employeeProfile: { include: { department: true, location: true } } },
  });

  const { passwordHash: _ignored, ...safeUser } = user;
  return ok(res, safeUser);
});

export const toggleUserActive = asyncHandler(async (req, res) => {
  const existing = await prisma.user.findUnique({ where: { id: req.params.id } });
  if (!existing) return fail(res, 'User not found', 404);

  const nextActive = !existing.isActive;
  const updated = await prisma.user.update({
    where: { id: req.params.id },
    data: { isActive: nextActive, status: nextActive ? 'Active' : 'Inactive' },
  });
  const { passwordHash: _ignored, ...safeUser } = updated;
  return ok(res, safeUser);
});

export const deleteUser = asyncHandler(async (req, res) => {
  await prisma.user.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

// Shifts & Overtime & Holidays & Calendars
export const getShifts = asyncHandler(async (req, res) => {
  const shifts = await prisma.shift.findMany({ where: { organizationId: getOrgId(req) } });
  return ok(res, shifts);
});
export const createShift = asyncHandler(async (req, res) => {
  const shift = await prisma.shift.create({ data: { ...req.body, organizationId: getOrgId(req) } });
  return created(res, shift);
});
export const updateShift = asyncHandler(async (req, res) => {
  const shift = await prisma.shift.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, shift);
});
export const deleteShift = asyncHandler(async (req, res) => {
  await prisma.shift.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

export const getOvertimePolicies = asyncHandler(async (req, res) => {
  const items = await prisma.overtimePolicy.findMany({ where: { organizationId: getOrgId(req) } });
  return ok(res, items);
});
export const createOvertimePolicy = asyncHandler(async (req, res) => {
  const item = await prisma.overtimePolicy.create({ data: { ...req.body, organizationId: getOrgId(req) } });
  return created(res, item);
});
export const updateOvertimePolicy = asyncHandler(async (req, res) => {
  const item = await prisma.overtimePolicy.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, item);
});
export const deleteOvertimePolicy = asyncHandler(async (req, res) => {
  await prisma.overtimePolicy.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

export const getHolidays = asyncHandler(async (req, res) => {
  const items = await prisma.holiday.findMany({ where: { organizationId: getOrgId(req) }, orderBy: { date: 'asc' } });
  return ok(res, items);
});
export const createHoliday = asyncHandler(async (req, res) => {
  const item = await prisma.holiday.create({
    data: { ...req.body, date: new Date(req.body.date), organizationId: getOrgId(req) },
  });
  return created(res, item);
});
export const deleteHoliday = asyncHandler(async (req, res) => {
  await prisma.holiday.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

// Policies, Roles, Attendance, Audit Logs
export const getPolicies = asyncHandler(async (req, res) => {
  const items = await prisma.policy.findMany({ where: { organizationId: getOrgId(req) } });
  return ok(res, items);
});
export const createPolicy = asyncHandler(async (req, res) => {
  const item = await prisma.policy.create({ data: { ...req.body, organizationId: getOrgId(req) } });
  return created(res, item);
});
export const updatePolicy = asyncHandler(async (req, res) => {
  const item = await prisma.policy.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, item);
});
export const deletePolicy = asyncHandler(async (req, res) => {
  await prisma.policy.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

export const getRoles = asyncHandler(async (req, res) => {
  const items = await prisma.roleDefinition.findMany({ where: { organizationId: getOrgId(req) } });
  return ok(res, items);
});
export const createRole = asyncHandler(async (req, res) => {
  const item = await prisma.roleDefinition.create({ data: { ...req.body, organizationId: getOrgId(req) } });
  return created(res, item);
});
export const updateRole = asyncHandler(async (req, res) => {
  const item = await prisma.roleDefinition.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, item);
});
export const deleteRole = asyncHandler(async (req, res) => {
  await prisma.roleDefinition.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

export const getAllAttendance = asyncHandler(async (req, res) => {
  const { page, limit, skip, search } = parsePagination(req.query);
  const { date, status, locationId } = req.query;

  const where = {
    user: {
      organizationId: getOrgId(req),
      ...(search ? { OR: [{ name: { contains: search } }, { email: { contains: search } }] } : {}),
    },
    ...(date ? { date: String(date) } : {}),
    ...(status ? { status: String(status) } : {}),
    ...(locationId ? { locationId: String(locationId) } : {}),
  };

  const [logs, total] = await Promise.all([
    prisma.attendanceLog.findMany({
      where,
      include: { user: { select: { id: true, name: true, email: true, employeeProfile: true } }, location: true },
      orderBy: { clockIn: 'desc' },
      skip,
      take: limit,
    }),
    prisma.attendanceLog.count({ where }),
  ]);
  return ok(res, logs.map(serializeAttendance), { pagination: buildPaginationMeta(total, page, limit) });
});

export const getAuditLogs = asyncHandler(async (req, res) => {
  const { page, limit, skip, search } = parsePagination(req.query);
  const { module, level } = req.query;

  const where = {
    organizationId: getOrgId(req),
    ...(module ? { module: String(module) } : {}),
    ...(level ? { level: String(level) } : {}),
    ...(search ? { OR: [{ action: { contains: search } }, { actor: { contains: search } }, { details: { contains: search } }] } : {}),
  };

  const [logs, total] = await Promise.all([
    prisma.auditLog.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.auditLog.count({ where }),
  ]);
  return ok(res, logs.map(serializeAttendance), { pagination: buildPaginationMeta(total, page, limit) });
});

export const updateHoliday = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (data.date) data.date = new Date(data.date);
  const item = await prisma.holiday.update({ where: { id: req.params.id }, data });
  return ok(res, item);
});

export const duplicateRole = asyncHandler(async (req, res) => {
  const orig = await prisma.roleDefinition.findUnique({ where: { id: req.params.id } });
  if (!orig) return fail(res, 'Role not found', 404);
  const copy = await prisma.roleDefinition.create({
    data: {
      organizationId: getOrgId(req),
      name: `${orig.name} Copy`,
      description: orig.description,
      permissions: orig.permissions,
      isSystem: false,
    },
  });
  return created(res, copy);
});

export const uploadOrganizationLogo = asyncHandler(async (req, res) => {
  if (!req.file) return fail(res, 'Logo image file is required', 400);
  const logoUrl = `/uploads/${req.file.filename}`;
  await prisma.organization.update({
    where: { id: getOrgId(req) },
    data: { logoUrl },
  });
  await recordAuditLog({
    organizationId: getOrgId(req),
    action: 'ORG_LOGO_UPDATED',
    module: 'Organization',
    actor: req.user.name,
  });
  return ok(res, { logoUrl, url: logoUrl });
});

export const deleteOrganizationLogo = asyncHandler(async (req, res) => {
  await prisma.organization.update({
    where: { id: getOrgId(req) },
    data: { logoUrl: null },
  });
  return ok(res, { deleted: true });
});
