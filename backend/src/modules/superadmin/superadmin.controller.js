import { prisma } from '../../config/prisma.js';
import { asyncHandler, created, ok } from '../../utils/apiResponse.js';

export const getPlatformStats = asyncHandler(async (_req, res) => {
  const [totalOrganizations, totalUsers, totalEmployees, totalCandidates, totalJobPosts] = await Promise.all([
    prisma.organization.count(),
    prisma.user.count(),
    prisma.employeeProfile.count(),
    prisma.user.count({ where: { role: 'CANDIDATE' } }),
    prisma.jobPost.count(),
  ]);

  return ok(res, {
    totalOrganizations,
    totalUsers,
    totalEmployees,
    totalCandidates,
    totalJobPosts,
    revenueMetrics: { mrr: 0, arr: 0, newOrgsThisMonth: totalOrganizations, momGrowth: 0 },
  });
});

export const getSystemHealth = asyncHandler(async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  return ok(res, { status: 'Healthy', database: 'Connected', timestamp: new Date().toISOString() });
});

export const getOrganizations = asyncHandler(async (_req, res) => {
  const orgs = await prisma.organization.findMany({
    include: {
      pricingPlan: true,
      _count: { select: { users: true, departments: true, locations: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, orgs);
});

export const createOrganization = asyncHandler(async (req, res) => {
  const org = await prisma.organization.create({ data: req.body });
  return created(res, org);
});

export const updateOrganization = async (req, res) => {
  const org = await prisma.organization.update({
    where: { id: req.params.id },
    data: req.body,
  });
  return ok(res, org);
};

export const suspendOrganization = asyncHandler(async (req, res) => {
  const org = await prisma.organization.update({
    where: { id: req.params.id },
    data: { status: 'SUSPENDED' },
  });
  return ok(res, org);
});

export const activateOrganization = asyncHandler(async (req, res) => {
  const org = await prisma.organization.update({
    where: { id: req.params.id },
    data: { status: 'ACTIVE' },
  });
  return ok(res, org);
});

export const deleteOrganization = asyncHandler(async (req, res) => {
  await prisma.organization.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

export const getPricingPlans = asyncHandler(async (_req, res) => {
  const plans = await prisma.pricingPlan.findMany({
    include: { _count: { select: { organizations: true } } },
    orderBy: { displayOrder: 'asc' },
  });
  return ok(res, plans);
});

export const createPricingPlan = asyncHandler(async (req, res) => {
  const plan = await prisma.pricingPlan.create({ data: req.body });
  return created(res, plan);
});

export const updatePricingPlan = asyncHandler(async (req, res) => {
  const plan = await prisma.pricingPlan.update({
    where: { id: req.params.id },
    data: req.body,
  });
  return ok(res, plan);
});

export const deletePricingPlan = asyncHandler(async (req, res) => {
  await prisma.pricingPlan.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
});

export const getPlatformUsers = asyncHandler(async (_req, res) => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      isActive: true,
      status: true,
      organizationId: true,
      organization: { select: { id: true, name: true } },
      employeeProfile: true,
      createdAt: true,
      lastLoginAt: true,
    },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, users);
});

export const getPlatformAuditLogs = asyncHandler(async (_req, res) => {
  const logs = await prisma.auditLog.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });
  return ok(res, logs);
});
