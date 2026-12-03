import { Models } from '../models/index.js';
import { asyncHandler, created, fail, ok } from '../utils/apiResponse.js';

const getOrgId = (req) => req.user?.organizationId || 'org-1';

// Work Calendars
export const getCalendars = asyncHandler(async (req, res) => {
  const items = await Models.WorkCalendar.findMany({ where: { organizationId: getOrgId(req) } });
  return ok(res, items);
});

export const createCalendar = asyncHandler(async (req, res) => {
  const item = await Models.WorkCalendar.create({ data: { ...req.body, organizationId: getOrgId(req) } });
  return created(res, item);
});

export const updateCalendar = asyncHandler(async (req, res) => {
  const item = await Models.WorkCalendar.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, item);
});

export const deleteCalendar = asyncHandler(async (req, res) => {
  await Models.WorkCalendar.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

// Benefit Plans
export const getBenefits = asyncHandler(async (req, res) => {
  const items = await Models.BenefitPlan.findMany({ where: { organizationId: getOrgId(req) } });
  return ok(res, items);
});

export const createBenefit = asyncHandler(async (req, res) => {
  const item = await Models.BenefitPlan.create({
    data: { ...req.body, coverageAmount: Number(req.body.coverageAmount) || 0, organizationId: getOrgId(req) },
  });
  return created(res, item);
});

export const updateBenefit = asyncHandler(async (req, res) => {
  const item = await Models.BenefitPlan.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, item);
});

export const deleteBenefit = asyncHandler(async (req, res) => {
  await Models.BenefitPlan.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

// Announcements
export const getAnnouncements = asyncHandler(async (req, res) => {
  const items = await Models.Announcement.findMany({
    where: { organizationId: getOrgId(req) },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, items);
});

export const createAnnouncement = asyncHandler(async (req, res) => {
  const item = await Models.Announcement.create({
    data: { ...req.body, author: req.user.name, organizationId: getOrgId(req) },
  });
  return created(res, item);
});

// Attendance Update / Delete
const parseAttendanceTime = (baseDateStr, val) => {
  if (val === undefined) return undefined;
  if (val === null || val === '') return null;
  const s = String(val).trim();
  if (/^\d{2}:\d{2}(:\d{2})?$/.test(s)) {
    const datePart = baseDateStr || new Date().toISOString().split('T')[0];
    const d = new Date(`${datePart}T${s.length === 5 ? `${s}:00` : s}`);
    return Number.isNaN(d.getTime()) ? undefined : d;
  }
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? undefined : d;
};

export const updateAttendance = asyncHandler(async (req, res) => {
  const existing = await Models.AttendanceLog.findUnique({ where: { id: req.params.id } });
  if (!existing) return fail(res, 'Attendance record not found', 404);

  const { status, mode, clockIn, clockOut, notes, locationId, date } = req.body;
  const baseDate = date || existing.date;
  const parsedIn = parseAttendanceTime(baseDate, clockIn);
  const parsedOut = parseAttendanceTime(baseDate, clockOut);

  const item = await Models.AttendanceLog.update({
    where: { id: req.params.id },
    data: {
      ...(status !== undefined ? { status } : {}),
      ...(mode !== undefined ? { mode } : {}),
      ...(notes !== undefined ? { notes } : {}),
      ...(locationId !== undefined ? { locationId: locationId || null } : {}),
      ...(date !== undefined ? { date } : {}),
      ...(parsedIn !== undefined && parsedIn !== null ? { clockIn: parsedIn } : {}),
      ...(parsedOut !== undefined ? { clockOut: parsedOut } : {}),
    },
  });
  return ok(res, item);
});

export const deleteAttendance = asyncHandler(async (req, res) => {
  await Models.AttendanceLog.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

// Integrations
export const getIntegrations = asyncHandler(async (req, res) => {
  const items = await Models.Integration.findMany({ where: { organizationId: getOrgId(req) } });
  return ok(res, items);
});

export const createIntegration = asyncHandler(async (req, res) => {
  const item = await Models.Integration.create({ data: { ...req.body, organizationId: getOrgId(req) } });
  return created(res, item);
});

export const updateIntegration = asyncHandler(async (req, res) => {
  const item = await Models.Integration.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, item);
});

export const deleteIntegration = asyncHandler(async (req, res) => {
  await Models.Integration.deleteMany({ where: { id: req.params.id, organizationId: getOrgId(req) } });
  return ok(res, { deleted: true });
});

export const getReportSummary = asyncHandler(async (req, res) => {
  const organizationId = getOrgId(req);
  const [users, departments, locations, attendance, leaves] = await Promise.all([
    Models.User.findMany({
      where: { organizationId },
      select: { id: true, name: true, email: true, role: true, status: true, isActive: true, createdAt: true },
    }),
    Models.Department.findMany({ where: { organizationId } }),
    Models.Location.findMany({ where: { organizationId } }),
    Models.AttendanceLog.findMany({ where: { user: { organizationId } }, orderBy: { clockIn: 'desc' }, take: 100 }),
    Models.LeaveRequest.findMany({ where: { user: { organizationId } }, orderBy: { createdAt: 'desc' }, take: 100 }),
  ]);

  return ok(res, { users, departments, locations, attendance, leaves });
});
