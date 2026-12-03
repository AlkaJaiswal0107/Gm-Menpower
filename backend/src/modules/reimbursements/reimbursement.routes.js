import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import { prisma } from '../../config/prisma.js';
import { asyncHandler, ok } from '../../utils/apiResponse.js';

const router = Router();
router.use(authenticate, authorizeRoles('ADMIN', 'HR', 'MANAGER'));

const serializeReimbursementForAdmin = (item) => {
  const s = String(item.status || 'Pending').toLowerCase();
  const isPaid = s === 'paid' || s === 'processed';
  const isRejected = s === 'rejected';
  const isFinalApproved = s === 'approved' || isPaid;

  return {
    ...item,
    employee: {
      fullName: item.user?.employeeProfile?.fullName || item.user?.name || 'Employee',
      employeeId: item.user?.employeeProfile?.employeeId || '—',
      department: item.user?.employeeProfile?.department || null,
    },
    managerStatus: isRejected ? 'Rejected' : (s === 'manager_approved' || isFinalApproved ? 'Approved' : 'Pending'),
    finalApprovalStatus: isRejected ? 'Rejected' : (isFinalApproved ? 'Approved' : 'Pending'),
    paymentStatus: isPaid ? 'Processed' : 'Pending',
    paymentDate: isPaid ? item.updatedAt : null,
  };
};

const userInclude = {
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      employeeProfile: {
        select: {
          id: true,
          fullName: true,
          employeeId: true,
          department: { select: { name: true } },
        },
      },
    },
  },
};

router.get('/final-approvals', asyncHandler(async (req, res) => {
  const items = await prisma.reimbursement.findMany({
    where: { user: { organizationId: req.user.organizationId } },
    include: userInclude,
    orderBy: { createdAt: 'desc' },
  });
  return ok(res, items.map(serializeReimbursementForAdmin));
}));

router.patch('/:id/review', asyncHandler(async (req, res) => {
  const item = await prisma.reimbursement.update({
    where: { id: req.params.id },
    data: { status: req.body.status },
    include: userInclude,
  });
  return ok(res, serializeReimbursementForAdmin(item));
}));

router.post('/:id/pay', asyncHandler(async (req, res) => {
  const item = await prisma.reimbursement.update({
    where: { id: req.params.id },
    data: { status: 'Paid' },
    include: userInclude,
  });
  return ok(res, serializeReimbursementForAdmin(item));
}));

export default router;
