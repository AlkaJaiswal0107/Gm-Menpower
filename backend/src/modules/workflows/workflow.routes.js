import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import { prisma } from '../../config/prisma.js';
import { asyncHandler, created, ok } from '../../utils/apiResponse.js';

const router = Router();
router.use(authenticate, authorizeRoles('ADMIN', 'SUPERADMIN'));

router.get('/', asyncHandler(async (req, res) => {
  const workflows = await prisma.approvalWorkflow.findMany({
    where: { organizationId: req.user.organizationId },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, workflows);
}));

router.post('/', asyncHandler(async (req, res) => {
  const wf = await prisma.approvalWorkflow.create({
    data: { ...req.body, organizationId: req.user.organizationId },
  });
  return created(res, wf);
}));

router.patch('/:id', asyncHandler(async (req, res) => {
  const wf = await prisma.approvalWorkflow.update({
    where: { id: req.params.id },
    data: { ...req.body, version: { increment: 1 } },
  });
  return ok(res, wf);
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  await prisma.approvalWorkflow.delete({ where: { id: req.params.id } });
  return ok(res, { deleted: true });
}));

export default router;
