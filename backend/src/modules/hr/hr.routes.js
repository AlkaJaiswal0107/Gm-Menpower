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

router.use(authenticate);

const hrAndAdmin = authorizeRoles('HR', 'ADMIN', 'SUPERADMIN');
const hrManagerAdmin = authorizeRoles('HR', 'MANAGER', 'ADMIN', 'SUPERADMIN');

router.get('/jobs', hrAndAdmin, getJobs);
router.get('/jobs/:id', hrAndAdmin, getJobById);
router.post('/jobs', hrAndAdmin, createJob);
router.patch('/jobs/:id', hrAndAdmin, updateJob);
router.delete('/jobs/:id', hrAndAdmin, deleteJob);

router.get('/applications', hrAndAdmin, getApplications);
router.patch('/applications/:id', hrAndAdmin, updateApplicationStatus);
router.delete('/applications/:id', hrAndAdmin, deleteApplication);

router.get('/leaves', hrManagerAdmin, getAllLeaves);
router.patch('/leaves/:id/review', hrManagerAdmin, reviewLeave);

router.get('/tickets', hrAndAdmin, getAllTickets);
router.post('/tickets/:id/reply', hrAndAdmin, replyTicket);
router.patch('/tickets/:id/status', hrAndAdmin, updateTicketStatus);

router.get('/exits', hrManagerAdmin, getExits);
router.patch('/exits/:id', hrManagerAdmin, updateExitStatus);

router.get('/payroll/snapshots', getPayrollSnapshots);
router.post('/payroll/run', hrAndAdmin, runPayrollBatch);
router.post('/payroll/:id/finalize', hrAndAdmin, finalizePayroll);

router.get('/interviews', hrAndAdmin, getInterviews);
router.post('/interviews', hrAndAdmin, scheduleInterview);
router.patch('/interviews/:id', hrAndAdmin, updateInterview);
router.delete('/interviews/:id', hrAndAdmin, deleteInterview);

router.get('/offers', hrAndAdmin, getOffers);
router.post('/offers', hrAndAdmin, createOffer);
router.patch('/offers/:id', hrAndAdmin, updateOffer);
router.delete('/offers/:id', hrAndAdmin, deleteOffer);

router.get('/onboarding', hrAndAdmin, getOnboarding);
router.post('/onboarding', hrAndAdmin, createOnboarding);
router.patch('/onboarding/:id', hrAndAdmin, updateOnboarding);
router.delete('/onboarding/:id', hrAndAdmin, deleteOnboarding);

router.get('/increments', hrAndAdmin, getIncrementRequests);
router.patch('/increments/:id/review', hrAndAdmin, reviewIncrementRequest);

export default router;
