import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import { upload } from '../../middlewares/upload.middleware.js';
import { validateBody } from '../../middlewares/validate.middleware.js';
import { departmentSchema, locationSchema } from '../../validators/core.validator.js';
import {
  createDepartment,
  createHoliday,
  createLocation,
  createOvertimePolicy,
  createPolicy,
  createRole,
  createShift,
  createUser,
  deleteDepartment,
  deleteHoliday,
  deleteLocation,
  deleteOrganizationLogo,
  deleteOvertimePolicy,
  deletePolicy,
  deleteRole,
  deleteShift,
  deleteUser,
  duplicateRole,
  getAllAttendance,
  getAllUsers,
  getAuditLogs,
  getDashboardStats,
  getDepartments,
  getHolidays,
  getLocations,
  getOrganization,
  getOvertimePolicies,
  getPolicies,
  getRoles,
  getShifts,
  getUserById,
  toggleUserActive,
  updateDepartment,
  updateHoliday,
  updateLocation,
  updateOrganization,
  updateOvertimePolicy,
  updatePolicy,
  updateRole,
  updateShift,
  updateUser,
  uploadOrganizationLogo,
} from './admin.controller.js';
import {
  createAnnouncement,
  createBenefit,
  createCalendar,
  createIntegration,
  deleteAttendance,
  deleteBenefit,
  deleteCalendar,
  deleteIntegration,
  getAnnouncements,
  getBenefits,
  getCalendars,
  getIntegrations,
  updateAttendance,
  updateBenefit,
  updateCalendar,
  updateIntegration,
} from '../../controllers/admin.extended.controller.js';

const router = Router();

router.use(authenticate, authorizeRoles('ADMIN', 'SUPERADMIN'));

router.get('/stats', getDashboardStats);
router.get('/organization', getOrganization);
router.patch('/organization', updateOrganization);
router.post('/organization/logo', upload.single('file'), uploadOrganizationLogo);
router.delete('/organization/logo', deleteOrganizationLogo);

router.get('/departments', getDepartments);
router.post('/departments', validateBody(departmentSchema), createDepartment);
router.patch('/departments/:id', updateDepartment);
router.delete('/departments/:id', deleteDepartment);

router.get('/locations', getLocations);
router.post('/locations', validateBody(locationSchema), createLocation);
router.patch('/locations/:id', updateLocation);
router.delete('/locations/:id', deleteLocation);

router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.post('/users', createUser);
router.patch('/users/:id', updateUser);
router.post('/users/:id/toggle-active', toggleUserActive);
router.delete('/users/:id', deleteUser);

router.get('/shifts', getShifts);
router.post('/shifts', createShift);
router.patch('/shifts/:id', updateShift);
router.delete('/shifts/:id', deleteShift);

router.get('/overtime-policies', getOvertimePolicies);
router.post('/overtime-policies', createOvertimePolicy);
router.patch('/overtime-policies/:id', updateOvertimePolicy);
router.delete('/overtime-policies/:id', deleteOvertimePolicy);

router.get('/holidays', getHolidays);
router.post('/holidays', createHoliday);
router.patch('/holidays/:id', updateHoliday);
router.delete('/holidays/:id', deleteHoliday);

router.get('/policies', getPolicies);
router.post('/policies', createPolicy);
router.patch('/policies/:id', updatePolicy);
router.delete('/policies/:id', deletePolicy);

router.get('/roles', getRoles);
router.post('/roles', createRole);
router.post('/roles/:id/duplicate', duplicateRole);
router.patch('/roles/:id', updateRole);
router.delete('/roles/:id', deleteRole);

router.get('/attendance', getAllAttendance);
router.patch('/attendance/:id', updateAttendance);
router.delete('/attendance/:id', deleteAttendance);
router.get('/audit-logs', getAuditLogs);

router.get('/calendars', getCalendars);
router.post('/calendars', createCalendar);
router.patch('/calendars/:id', updateCalendar);
router.delete('/calendars/:id', deleteCalendar);

router.get('/benefits', getBenefits);
router.post('/benefits', createBenefit);
router.patch('/benefits/:id', updateBenefit);
router.delete('/benefits/:id', deleteBenefit);

router.get('/announcements', getAnnouncements);
router.post('/announcements', createAnnouncement);

router.get('/integrations', getIntegrations);
router.post('/integrations', createIntegration);
router.patch('/integrations/:id', updateIntegration);
router.delete('/integrations/:id', deleteIntegration);

export default router;
