import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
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
  deleteOvertimePolicy,
  deletePolicy,
  deleteRole,
  deleteShift,
  deleteUser,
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
  toggleUserActive,
  updateDepartment,
  updateLocation,
  updateOrganization,
  updateOvertimePolicy,
  updatePolicy,
  updateRole,
  updateShift,
  updateUser,
} from './admin.controller.js';

const router = Router();

router.use(authenticate, authorizeRoles('ADMIN', 'SUPERADMIN'));

router.get('/stats', getDashboardStats);
router.get('/organization', getOrganization);
router.patch('/organization', updateOrganization);

router.get('/departments', getDepartments);
router.post('/departments', createDepartment);
router.patch('/departments/:id', updateDepartment);
router.delete('/departments/:id', deleteDepartment);

router.get('/locations', getLocations);
router.post('/locations', createLocation);
router.patch('/locations/:id', updateLocation);
router.delete('/locations/:id', deleteLocation);

router.get('/users', getAllUsers);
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
router.delete('/holidays/:id', deleteHoliday);

router.get('/policies', getPolicies);
router.post('/policies', createPolicy);
router.patch('/policies/:id', updatePolicy);
router.delete('/policies/:id', deletePolicy);

router.get('/roles', getRoles);
router.post('/roles', createRole);
router.patch('/roles/:id', updateRole);
router.delete('/roles/:id', deleteRole);

router.get('/attendance', getAllAttendance);
router.get('/audit-logs', getAuditLogs);

export default router;
