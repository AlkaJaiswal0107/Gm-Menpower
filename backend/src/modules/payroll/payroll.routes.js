import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import { prisma } from '../../config/prisma.js';
import { asyncHandler, created, ok } from '../../utils/apiResponse.js';

const router = Router();
router.use(authenticate, authorizeRoles('ADMIN', 'HR', 'SUPERADMIN'));

const orgId = (req) => req.user?.organizationId || 'org-1';

// Salary Structures
router.get('/structures', asyncHandler(async (req, res) => {
  const items = await prisma.salaryStructure.findMany({ where: { organizationId: orgId(req) } });
  return ok(res, items);
}));
router.post('/structures', asyncHandler(async (req, res) => {
  const item = await prisma.salaryStructure.create({ data: { ...req.body, organizationId: orgId(req) } });
  return created(res, item);
}));
router.patch('/structures/:id', asyncHandler(async (req, res) => {
  const item = await prisma.salaryStructure.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, item);
}));
router.delete('/structures/:id', asyncHandler(async (req, res) => {
  await prisma.salaryStructure.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
}));

// Salary Components
router.get('/components', asyncHandler(async (req, res) => {
  const items = await prisma.salaryComponent.findMany({ where: { organizationId: orgId(req) } });
  return ok(res, items);
}));
router.post('/components', asyncHandler(async (req, res) => {
  const item = await prisma.salaryComponent.create({ data: { ...req.body, organizationId: orgId(req) } });
  return created(res, item);
}));
router.patch('/components/:id', asyncHandler(async (req, res) => {
  const item = await prisma.salaryComponent.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, item);
}));
router.delete('/components/:id', asyncHandler(async (req, res) => {
  await prisma.salaryComponent.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
}));

// Deductions
router.get('/deductions', asyncHandler(async (req, res) => {
  const items = await prisma.deductionRule.findMany({ where: { organizationId: orgId(req) } });
  return ok(res, items);
}));
router.post('/deductions', asyncHandler(async (req, res) => {
  const item = await prisma.deductionRule.create({ data: { ...req.body, organizationId: orgId(req) } });
  return created(res, item);
}));
router.patch('/deductions/:id', asyncHandler(async (req, res) => {
  const item = await prisma.deductionRule.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, item);
}));
router.delete('/deductions/:id', asyncHandler(async (req, res) => {
  await prisma.deductionRule.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
}));

// Tax Rules
router.get('/taxes', asyncHandler(async (req, res) => {
  const items = await prisma.taxRule.findMany({ where: { organizationId: orgId(req) } });
  return ok(res, items);
}));
router.post('/taxes', asyncHandler(async (req, res) => {
  const item = await prisma.taxRule.create({ data: { ...req.body, organizationId: orgId(req) } });
  return created(res, item);
}));
router.patch('/taxes/:id', asyncHandler(async (req, res) => {
  const item = await prisma.taxRule.update({ where: { id: req.params.id }, data: req.body });
  return ok(res, item);
}));
router.delete('/taxes/:id', asyncHandler(async (req, res) => {
  await prisma.taxRule.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
}));

export default router;
