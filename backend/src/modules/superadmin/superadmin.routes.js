import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import { asyncHandler } from '../../utils/apiResponse.js';
import {
  activateOrganization,
  createOrganization,
  createPricingPlan,
  deleteOrganization,
  deletePricingPlan,
  getOrganizations,
  getPlatformAuditLogs,
  getPlatformStats,
  getPlatformUsers,
  getPricingPlans,
  getSystemHealth,
  suspendOrganization,
  updateOrganization,
  updatePricingPlan,
} from './superadmin.controller.js';

const router = Router();

router.use(authenticate, authorizeRoles('SUPERADMIN'));

router.get('/stats', getPlatformStats);
router.get('/health', getSystemHealth);
router.get('/organizations', getOrganizations);
router.post('/organizations', createOrganization);
router.patch('/organizations/:id', asyncHandler(updateOrganization));
router.post('/organizations/:id/suspend', suspendOrganization);
router.post('/organizations/:id/activate', activateOrganization);
router.delete('/organizations/:id', deleteOrganization);

router.get('/pricing-plans', getPricingPlans);
router.post('/pricing-plans', createPricingPlan);
router.patch('/pricing-plans/:id', updatePricingPlan);
router.delete('/pricing-plans/:id', deletePricingPlan);

router.get('/users', getPlatformUsers);
router.get('/audit-logs', getPlatformAuditLogs);

export default router;
