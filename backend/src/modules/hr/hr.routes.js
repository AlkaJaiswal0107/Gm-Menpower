import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import {
  createJob,
  deleteJob,
  getAllLeaves,
  getAllTickets,
  getApplications,
  getExits,
  getJobs,
  getPayrollSnapshots,
  replyTicket,
  reviewLeave,
  updateApplicationStatus,
  updateExitStatus,
  updateJob,
  updateTicketStatus,
} from './hr.controller.js';

const router = Router();

router.use(authenticate, authorizeRoles('HR', 'ADMIN', 'SUPERADMIN'));

router.get('/jobs', getJobs);
router.post('/jobs', createJob);
router.patch('/jobs/:id', updateJob);
router.delete('/jobs/:id', deleteJob);

router.get('/applications', getApplications);
router.patch('/applications/:id', updateApplicationStatus);

router.get('/leaves', getAllLeaves);
router.patch('/leaves/:id/review', reviewLeave);

router.get('/tickets', getAllTickets);
router.post('/tickets/:id/reply', replyTicket);
router.patch('/tickets/:id/status', updateTicketStatus);

router.get('/exits', getExits);
router.patch('/exits/:id', updateExitStatus);

router.get('/payroll/snapshots', getPayrollSnapshots);

export default router;
