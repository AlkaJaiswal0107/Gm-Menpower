import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import {
  createJob,
  deleteApplication,
  deleteJob,
  getAllLeaves,
  getAllTickets,
  getApplications,
  getExits,
  getJobById,
  getJobs,
  getPayrollSnapshots,
  replyTicket,
  reviewLeave,
  updateApplicationStatus,
  updateExitStatus,
  updateJob,
  updateTicketStatus,
} from './hr.controller.js';
import {
  createOffer,
  createOnboarding,
  deleteInterview,
  deleteOffer,
  deleteOnboarding,
  finalizePayroll,
  getIncrementRequests,
  getInterviews,
  getOffers,
  getOnboarding,
  reviewIncrementRequest,
  runPayrollBatch,
  scheduleInterview,
  updateInterview,
  updateOffer,
  updateOnboarding,
} from '../../controllers/hr.lifecycle.controller.js';

const router = Router();

router.use(authenticate, authorizeRoles('HR', 'ADMIN', 'SUPERADMIN'));

router.get('/jobs', getJobs);
router.get('/jobs/:id', getJobById);
router.post('/jobs', createJob);
router.patch('/jobs/:id', updateJob);
router.delete('/jobs/:id', deleteJob);

router.get('/applications', getApplications);
router.patch('/applications/:id', updateApplicationStatus);
router.delete('/applications/:id', deleteApplication);

router.get('/leaves', getAllLeaves);
router.patch('/leaves/:id/review', reviewLeave);

router.get('/tickets', getAllTickets);
router.post('/tickets/:id/reply', replyTicket);
router.patch('/tickets/:id/status', updateTicketStatus);

router.get('/exits', getExits);
router.patch('/exits/:id', updateExitStatus);

router.get('/payroll/snapshots', getPayrollSnapshots);
router.post('/payroll/run', runPayrollBatch);
router.post('/payroll/:id/finalize', finalizePayroll);

router.get('/interviews', getInterviews);
router.post('/interviews', scheduleInterview);
router.patch('/interviews/:id', updateInterview);
router.delete('/interviews/:id', deleteInterview);

router.get('/offers', getOffers);
router.post('/offers', createOffer);
router.patch('/offers/:id', updateOffer);
router.delete('/offers/:id', deleteOffer);

router.get('/onboarding', getOnboarding);
router.post('/onboarding', createOnboarding);
router.patch('/onboarding/:id', updateOnboarding);
router.delete('/onboarding/:id', deleteOnboarding);

router.get('/increments', getIncrementRequests);
router.patch('/increments/:id/review', reviewIncrementRequest);

export default router;
