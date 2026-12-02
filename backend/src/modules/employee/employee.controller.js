import path from 'node:path';
import fs from 'node:fs';
import { prisma } from '../../config/prisma.js';
import { env } from '../../config/env.js';
import { asyncHandler, created, fail, ok } from '../../utils/apiResponse.js';
import { evaluateGeofence } from '../../utils/geofence.js';
import { serializeAttendance, serializeUser } from '../../utils/serializers.js';

export const getDashboard = asyncHandler(async (req, res) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const [todayAttendance, tasks, leaves, approvedLeaves, announcements] = await Promise.all([
    prisma.attendanceLog.findFirst({
      where: { userId: req.user.id, date: todayStr },
      orderBy: { clockIn: 'desc' },
    }),
    prisma.task.findMany({
      where: { assigneeId: req.user.employeeProfile?.id || '' },
      take: 10,
    }),
    prisma.leaveRequest.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.leaveRequest.findMany({
      where: { userId: req.user.id, status: 'APPROVED' },
    }),
    prisma.announcement.findMany({
      where: { organizationId: req.user.organizationId || '' },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
  ]);

  const used = (type) =>
    approvedLeaves
      .filter((l) => String(l.leaveType).toLowerCase().includes(type))
      .reduce((sum, l) => sum + (Number(l.totalDays) || 0), 0);

  const emp = req.user.employeeProfile;
  const employeeSummary = {
    id: emp?.id || req.user.id,
    name: emp?.fullName || req.user.name,
    avatar: req.user.avatar || null,
    designation: emp?.designation || req.user.role || 'Team Member',
    department: emp?.department?.name || 'Unassigned',
    departmentDetails: emp?.department || null,
    location: emp?.location?.name || req.user.location?.name || '',
    locationDetails: emp?.location || req.user.location || null,
    employeeCode: emp?.employeeId || '—',
    shift: emp?.shift ? `${emp.shift.name} (${emp.shift.startTime} - ${emp.shift.endTime})` : 'No Shift Assigned',
    shiftDetails: emp?.shift || null,
  };

  return ok(res, {
    employee: employeeSummary,
    locationDetails: req.user.location,
    attendance: {
      isClockedIn: Boolean(todayAttendance && !todayAttendance.clockOut),
      clockInTime: todayAttendance?.clockIn || null,
      mode: todayAttendance?.mode || 'App Geo Check-in',
    },
    leaveBalance: {
      sick: Math.max(0, 6 - used('sick')),
      annual: Math.max(0, 12 - used('annual')),
      casual: Math.max(0, 5 - used('casual')),
      unpaid: used('unpaid'),
    },
    tasks,
    leaves,
    announcements,
  });
});

export const getProfile = asyncHandler(async (req, res) => {
  return ok(res, serializeUser(req.user));
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone } = req.body;
  const updated = await prisma.user.update({
    where: { id: req.user.id },
    data: {
      ...(name ? { name } : {}),
      ...(req.user.employeeProfile && (name || phone)
        ? {
            employeeProfile: {
              update: {
                ...(name ? { fullName: name } : {}),
                ...(phone ? { phone } : {}),
              },
            },
          }
        : {}),
    },
    include: { employeeProfile: true, location: true },
  });
  const { passwordHash: _ignored, ...safeUser } = updated;
  return ok(res, safeUser);
});

// Geo-Tagged Attendance
export const clockIn = asyncHandler(async (req, res) => {
  const { locationId, latitude, longitude, mode, photoProof, notes } = req.body;
  const targetLocationId = locationId || req.user.locationId;
  const location = targetLocationId
    ? await prisma.location.findUnique({ where: { id: targetLocationId } })
    : null;

  const { geofenceStatus, geofenceDistanceMeters } = evaluateGeofence(latitude, longitude, location);
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];

  const log = await prisma.attendanceLog.create({
    data: {
      userId: req.user.id,
      locationId: location?.id || null,
      date: dateStr,
      clockIn: now,
      status: 'Present',
      mode: mode || 'App Geo Check-in',
      latitude: latitude != null ? Number(latitude) : null,
      longitude: longitude != null ? Number(longitude) : null,
      geofenceStatus,
      geofenceDistanceMeters,
      photoProof: photoProof || null,
      notes: notes || null,
    },
    include: { location: true },
  });

  return created(res, log);
});

export const clockOut = asyncHandler(async (req, res) => {
  const active = await prisma.attendanceLog.findFirst({
    where: { userId: req.user.id, clockOut: null },
    orderBy: { clockIn: 'desc' },
  });

  if (!active) {
    return ok(res, { isClockedIn: false, status: 'Not Clocked In', alreadyClockedOut: true }, 'No active clock-in session found');
  }

  const updated = await prisma.attendanceLog.update({
    where: { id: active.id },
    data: { clockOut: new Date() },
  });

  return ok(res, updated);
});

export const getAttendanceHistory = asyncHandler(async (req, res) => {
  const logs = await prisma.attendanceLog.findMany({
    where: { userId: req.user.id },
    include: { location: true },
    orderBy: { clockIn: 'desc' },
  });
  return ok(res, logs.map(serializeAttendance));
});

// Leaves
export const getLeaves = asyncHandler(async (req, res) => {
  const leaves = await prisma.leaveRequest.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, leaves);
});

export const requestLeave = asyncHandler(async (req, res) => {
  const leave = await prisma.leaveRequest.create({
    data: {
      userId: req.user.id,
      leaveType: req.body.leaveType,
      startDate: new Date(req.body.startDate),
      endDate: new Date(req.body.endDate),
      totalDays: Number(req.body.totalDays) || 1,
      reason: req.body.reason,
      status: 'PENDING',
    },
  });
  return created(res, leave);
});

export const cancelLeave = asyncHandler(async (req, res) => {
  await prisma.leaveRequest.deleteMany({
    where: { id: req.params.id, userId: req.user.id, status: 'PENDING' },
  });
  return ok(res, { cancelled: true });
});

// Documents
export const getDocuments = asyncHandler(async (req, res) => {
  const docs = await prisma.employeeDocument.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, docs);
});

export const uploadDocument = asyncHandler(async (req, res) => {
  const fileUrl = req.file ? `/uploads/${req.file.filename}` : req.body.fileUrl || '';
  const doc = await prisma.employeeDocument.create({
    data: {
      userId: req.user.id,
      name: req.body.name || req.file?.originalname || 'Document',
      category: req.body.category || 'Other',
      size: req.body.size || (req.file ? `${Math.round(req.file.size / 1024)} KB` : null),
      fileUrl,
      uploadedBy: req.user.name,
    },
  });
  return created(res, doc);
});

export const deleteDocument = asyncHandler(async (req, res) => {
  await prisma.employeeDocument.deleteMany({ where: { id: req.params.id, userId: req.user.id } });
  return ok(res, { deleted: true });
});

// Performance Goals & Skills
export const getPerformance = asyncHandler(async (req, res) => {
  const [goals, skills] = await Promise.all([
    prisma.performanceGoal.findMany({ where: { userId: req.user.id }, orderBy: { createdAt: 'desc' } }),
    prisma.employeeSkill.findMany({ where: { userId: req.user.id }, orderBy: { createdAt: 'desc' } }),
  ]);
  return ok(res, { goals, skills, reviews: [] });
});

export const createGoal = asyncHandler(async (req, res) => {
  const goal = await prisma.performanceGoal.create({
    data: {
      userId: req.user.id,
      title: req.body.title,
      category: req.body.category || 'Operations',
      priority: req.body.priority || 'Medium',
      progress: Number(req.body.progress) || 0,
      dueDate: req.body.dueDate ? new Date(req.body.dueDate) : null,
    },
  });
  return created(res, goal);
});

export const updateGoal = asyncHandler(async (req, res) => {
  const goal = await prisma.performanceGoal.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, goal);
});

export const deleteGoal = asyncHandler(async (req, res) => {
  await prisma.performanceGoal.deleteMany({ where: { id: req.params.id, userId: req.user.id } });
  return ok(res, { deleted: true });
});

// Helpdesk Tickets & Resignations & Reimbursements
export const getTickets = asyncHandler(async (req, res) => {
  const tickets = await prisma.helpDeskTicket.findMany({
    where: { userId: req.user.id },
    include: { messages: { orderBy: { createdAt: 'asc' } } },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, tickets);
});

export const createTicket = asyncHandler(async (req, res) => {
  const ticket = await prisma.helpDeskTicket.create({
    data: {
      userId: req.user.id,
      subject: req.body.subject,
      category: req.body.category || 'General',
      priority: req.body.priority || 'Medium',
    },
  });
  return created(res, ticket);
});

export const replyTicket = asyncHandler(async (req, res) => {
  const msg = await prisma.ticketMessage.create({
    data: {
      ticketId: req.params.id,
      senderId: req.user.id,
      senderName: req.user.name,
      senderRole: req.user.role,
      text: req.body.text,
    },
  });
  return created(res, msg);
});

export const submitResignation = asyncHandler(async (req, res) => {
  const item = await prisma.resignation.create({
    data: {
      userId: req.user.id,
      reason: req.body.reason,
      lastWorkingDate: req.body.lastWorkingDate ? new Date(req.body.lastWorkingDate) : null,
    },
  });
  return created(res, item);
});

export const getResignation = asyncHandler(async (req, res) => {
  const item = await prisma.resignation.findFirst({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, item);
});

export const getReimbursements = asyncHandler(async (req, res) => {
  const items = await prisma.reimbursement.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, items);
});

export const createReimbursement = asyncHandler(async (req, res) => {
  const item = await prisma.reimbursement.create({
    data: {
      userId: req.user.id,
      title: req.body.title,
      category: req.body.category || 'Travel',
      amount: Number(req.body.amount) || 0,
      receiptUrl: req.body.receiptUrl || null,
    },
  });
  return created(res, item);
});

export const getLeaveBalance = asyncHandler(async (req, res) => {
  const approvedLeaves = await prisma.leaveRequest.findMany({
    where: { userId: req.user.id, status: 'APPROVED' },
  });
  const used = (type) =>
    approvedLeaves
      .filter((l) => String(l.leaveType).toLowerCase().includes(type))
      .reduce((sum, l) => sum + (Number(l.totalDays) || 0), 0);

  return ok(res, {
    sick: Math.max(0, 6 - used('sick')),
    annual: Math.max(0, 12 - used('annual')),
    casual: Math.max(0, 5 - used('casual')),
    unpaid: used('unpaid'),
  });
});

export const acknowledgePolicy = asyncHandler(async (req, res) => {
  const ack = await prisma.policyAcknowledgement.upsert({
    where: {
      policyId_userId: { policyId: req.params.id, userId: req.user.id },
    },
    update: { acknowledgedAt: new Date() },
    create: { policyId: req.params.id, userId: req.user.id },
  });
  return ok(res, ack);
});

export const getEmployeeBenefits = asyncHandler(async (req, res) => {
  const [availablePlans, enrollments, claims] = await Promise.all([
    prisma.benefitPlan.findMany({ where: { organizationId: req.user.organizationId, isActive: true } }),
    prisma.benefitEnrollment.findMany({ where: { userId: req.user.id }, include: { plan: true } }),
    prisma.reimbursement.findMany({ where: { userId: req.user.id }, orderBy: { createdAt: 'desc' } }),
  ]);
  return ok(res, {
    availablePlans,
    enrolledPlans: enrollments.map((e) => e.plan),
    claims,
  });
});

export const enrollBenefit = asyncHandler(async (req, res) => {
  const enrollment = await prisma.benefitEnrollment.upsert({
    where: { userId_planId: { userId: req.user.id, planId: req.params.id } },
    update: { status: 'Enrolled' },
    create: { userId: req.user.id, planId: req.params.id },
  });
  return created(res, enrollment);
});

export const getEmployeeTasks = asyncHandler(async (req, res) => {
  const tasks = await prisma.task.findMany({
    where: { assigneeId: req.user.employeeProfile?.id || '' },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, tasks);
});

export const getDocumentsDashboard = asyncHandler(async (req, res) => {
  const docs = await prisma.employeeDocument.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
  });
  const categoriesCount = new Set(docs.map((d) => d.category)).size || 4;
  return ok(res, {
    totalDocuments: docs.length,
    categoriesCount,
    recentUploads: docs.slice(0, 5),
  });
});

export const getDocumentCategories = asyncHandler(async (_req, res) => {
  return ok(res, ['Identification', 'Contract', 'Certification', 'Education', 'Other']);
});

export const downloadDocument = asyncHandler(async (req, res) => {
  const doc = await prisma.employeeDocument.findUnique({
    where: { id: req.params.id },
    include: { user: { select: { organizationId: true } } },
  });
  if (!doc) return fail(res, 'Document not found', 404);

  const isOwner = doc.userId === req.user.id;
  const isSameOrgAdminOrHr =
    ['ADMIN', 'HR'].includes(String(req.user.role).toUpperCase()) &&
    doc.user?.organizationId === req.user.organizationId;

  if (!isOwner && !isSameOrgAdminOrHr) {
    return fail(res, 'You do not have permission to download this document', 403);
  }

  if (doc.fileUrl && doc.fileUrl.startsWith('/uploads/')) {
    const filePath = path.resolve(process.cwd(), env.uploadDir, path.basename(doc.fileUrl));
    if (fs.existsSync(filePath)) {
      return res.download(filePath, doc.name);
    }
  }
  return ok(res, doc);
});
