import { prisma } from '../../config/prisma.js';
import { asyncHandler, created, ok } from '../../utils/apiResponse.js';
import { registerUser } from '../auth/auth.service.js';

export const getPricingPlans = asyncHandler(async (_req, res) => {
  const plans = await prisma.pricingPlan.findMany({
    where: { isActive: true },
    orderBy: { displayOrder: 'asc' },
  });
  return ok(res, plans);
});

export const getAvailableJobs = asyncHandler(async (_req, res) => {
  const jobs = await prisma.jobPost.findMany({
    where: { isActive: true, status: 'Published' },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, jobs);
});

export const registerOrganization = asyncHandler(async (req, res) => {
  const { organizationName, industry, companySize, country, adminName, email, password, plan } = req.body;
  const org = await prisma.organization.create({
    data: {
      name: organizationName || 'New Organization',
      industry,
      companySize,
      country,
      plan: plan || 'Enterprise',
      status: 'ACTIVE',
    },
  });

  const authResult = await registerUser({
    email,
    password: password || 'Password@123',
    name: adminName || 'Admin',
    role: 'ADMIN',
    organizationId: org.id,
  });

  return created(res, { organization: org, ...authResult });
});

export const bookDemo = asyncHandler(async (req, res) => {
  return created(res, { id: `demo_${Date.now()}`, ...req.body, status: 'Scheduled' });
});

export const submitContact = asyncHandler(async (req, res) => {
  return created(res, { id: `contact_${Date.now()}`, ...req.body, status: 'Received' });
});
