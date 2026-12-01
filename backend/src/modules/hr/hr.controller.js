import { prisma } from '../../config/prisma.js';
import { asyncHandler, created, ok } from '../../utils/apiResponse.js';

const getOrgId = (req) => req.user?.organizationId;

// Jobs & Applications
export const getJobs = asyncHandler(async (req, res) => {
  const jobs = await prisma.jobPost.findMany({
    where: { organizationId: getOrgId(req) },
    include: { _count: { select: { applications: true } } },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, jobs);
});

export const createJob = asyncHandler(async (req, res) => {
  const job = await prisma.jobPost.create({
    data: { ...req.body, organizationId: getOrgId(req) },
  });
  return created(res, job);
});

export const updateJob = asyncHandler(async (req, res) => {
  const job = await prisma.jobPost.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, job);
});

export const deleteJob = asyncHandler(async (req, res) => {
  await prisma.jobPost.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

export const getApplications = asyncHandler(async (req, res) => {
  const apps = await prisma.jobApplication.findMany({
    where: { job: { organizationId: getOrgId(req) } },
    include: { job: true },
    orderBy: { appliedAt: 'desc' },
  });
  return ok(res, apps);
});

export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const app = await prisma.jobApplication.update({
    where: { id: req.params.id },
    data: req.body,
  });
  return ok(res, app);
});

// Leaves & Tickets & Exits & Payroll
export const getAllLeaves = asyncHandler(async (req, res) => {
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

export const getAllTickets = asyncHandler(async (req, res) => {
  const tickets = await prisma.helpDeskTicket.findMany({
    where: { user: { organizationId: getOrgId(req) } },
    include: {
      user: { select: { id: true, email: true, name: true, employeeProfile: true } },
      messages: { orderBy: { createdAt: 'asc' } },
    },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, tickets);
});

export const replyTicket = asyncHandler(async (req, res) => {
  const msg = await prisma.ticketMessage.create({
    data: {
      ticketId: req.params.id,
      senderId: req.user.id,
      senderName: req.user.name,
      senderRole: req.user.role,
      text: req.body.text,
      attachment: req.body.attachment || null,
    },
  });
  return created(res, msg);
});

export const updateTicketStatus = asyncHandler(async (req, res) => {
  const ticket = await prisma.helpDeskTicket.update({
    where: { id: req.params.id },
    data: { status: req.body.status },
  });
  return ok(res, ticket);
});

export const getExits = asyncHandler(async (req, res) => {
  const exits = await prisma.resignation.findMany({
    where: { user: { organizationId: getOrgId(req) } },
    include: { user: { select: { id: true, email: true, name: true, employeeProfile: true } } },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, exits);
});

export const updateExitStatus = asyncHandler(async (req, res) => {
  const exit = await prisma.resignation.update({
    where: { id: req.params.id },
    data: req.body,
  });
  return ok(res, exit);
});

export const getPayrollSnapshots = asyncHandler(async (req, res) => {
  const snapshots = await prisma.payrollSnapshot.findMany({
    where: { employee: { user: { organizationId: getOrgId(req) } } },
    include: { employee: true },
    orderBy: [{ year: 'desc' }, { month: 'desc' }],
  });
  return ok(res, snapshots);
});
