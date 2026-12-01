import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import { prisma } from '../../config/prisma.js';
import { asyncHandler, ok } from '../../utils/apiResponse.js';

const router = Router();
router.use(authenticate, authorizeRoles('ADMIN', 'HR', 'MANAGER', 'SUPERADMIN'));

router.get('/final-approvals', asyncHandler(async (req, res) => {
  const items = await prisma.reimbursement.findMany({
    where: { user: { organizationId: req.user.organizationId } },
    include: { user: { select: { id: true, name: true, email: true } } },
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, items);
}));

router.patch('/:id/review', asyncHandler(async (req, res) => {
  const item = await prisma.reimbursement.update({
    where: { id: req.params.id },
    data: { status: req.body.status },
  });
  return ok(res, item);
}));

router.post('/:id/pay', asyncHandler(async (req, res) => {
  const item = await prisma.reimbursement.update({
    where: { id: req.params.id },
    data: { status: 'Paid' },
  });
  return ok(res, item);
}));

export default router;
