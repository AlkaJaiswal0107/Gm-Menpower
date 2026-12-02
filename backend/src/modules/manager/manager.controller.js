import { prisma } from '../../config/prisma.js';
import { asyncHandler, created, ok } from '../../utils/apiResponse.js';
import { serializeAttendance, serializeEmployeeProfile } from '../../utils/serializers.js';

const getOrgId = (req) => req.user?.organizationId;

export const getDashboard = asyncHandler(async (req, res) => {
  const organizationId = getOrgId(req);
  const todayStr = new Date().toISOString().split('T')[0];
  const [teamSize, presentToday, pendingLeaveApprovals, openTasks] = await Promise.all([
    prisma.employeeProfile.count({ where: { user: { organizationId } } }),
    prisma.attendanceLog.count({ where: { user: { organizationId }, date: todayStr } }),
    prisma.leaveRequest.count({ where: { user: { organizationId }, status: 'PENDING' } }),
    prisma.task.count({
      where: {
        status: { not: 'Completed' },
        assignee: { user: { organizationId } },
      },
    }),
  ]);

  return ok(res, {
    metrics: { teamSize, presentToday, pendingLeaveApprovals, openTasks },
  });
});

export const getTeam = asyncHandler(async (req, res) => {
  const team = await prisma.employeeProfile.findMany({
    where: { user: { organizationId: getOrgId(req) } },
    include: { department: true, location: true, user: { select: { id: true, email: true, role: true, isActive: true } } },
  });
  return ok(res, team.map(serializeEmployeeProfile));
});

export const getTeamAttendance = asyncHandler(async (req, res) => {
  const logs = await prisma.attendanceLog.findMany({
    where: { user: { organizationId: getOrgId(req) } },
    include: { user: { select: { id: true, name: true, email: true, employeeProfile: true } }, location: true },
    orderBy: { clockIn: 'desc' },
  });
  return ok(res, logs.map(serializeAttendance));
});

export const getTeamLeaves = asyncHandler(async (req, res) => {
  const leaves = await prisma.leaveRequest.findMany({
    where: { user: { organizationId: getOrgId(req) } },
    include: { user: { select: { id: true, email: true, name: true, employeeProfile: true } } },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, leaves);
});

export const reviewLeave = asyncHandler(async (req, res) => {
  const leave = await prisma.leaveRequest.update({
    where: { id: req.params.id },
    data: { status: req.body.status, reviewerNote: req.body.reviewerNote },
  });
  return ok(res, leave);
});

export const getTeamTasks = asyncHandler(async (req, res) => {
  const organizationId = getOrgId(req);
  const tasks = await prisma.task.findMany({
    where: { assignee: { user: { organizationId } } },
    include: { assignee: true },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, tasks);
});

export const assignTask = asyncHandler(async (req, res) => {
  const task = await prisma.task.create({
    data: {
      title: req.body.title,
      description: req.body.description,
      priority: req.body.priority || 'Medium',
      status: req.body.status || 'Pending',
      dueDate: req.body.dueDate ? new Date(req.body.dueDate) : null,
      assigneeId: req.body.assigneeId || null,
    },
  });
  return created(res, task);
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await prisma.task.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, task);
});

export const deleteTask = asyncHandler(async (req, res) => {
  await prisma.task.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

export const getReimbursements = asyncHandler(async (req, res) => {
  const items = await prisma.reimbursement.findMany({
    where: { user: { organizationId: getOrgId(req) } },
    include: { user: { select: { id: true, name: true, email: true } } },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, items);
});

export const reviewReimbursement = asyncHandler(async (req, res) => {
  const item = await prisma.reimbursement.update({
    where: { id: req.params.id },
    data: { status: req.body.status },
  });
  return ok(res, item);
});
