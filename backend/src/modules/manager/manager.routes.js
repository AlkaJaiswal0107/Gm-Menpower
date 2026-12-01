import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import {
  assignTask,
  deleteTask,
  getDashboard,
  getReimbursements,
  getTeam,
  getTeamAttendance,
  getTeamLeaves,
  getTeamTasks,
  reviewLeave,
  reviewReimbursement,
  updateTask,
} from './manager.controller.js';

const router = Router();

router.use(authenticate, authorizeRoles('MANAGER', 'HR', 'ADMIN', 'SUPERADMIN'));

router.get('/dashboard', getDashboard);
router.get('/team', getTeam);
router.get('/attendance', getTeamAttendance);
router.get('/leaves', getTeamLeaves);
router.patch('/leaves/:id/review', reviewLeave);

router.get('/tasks', getTeamTasks);
router.post('/tasks', assignTask);
router.patch('/tasks/:id', updateTask);
router.delete('/tasks/:id', deleteTask);

router.get('/reimbursements', getReimbursements);
router.patch('/reimbursements/:id/review', reviewReimbursement);

export default router;
