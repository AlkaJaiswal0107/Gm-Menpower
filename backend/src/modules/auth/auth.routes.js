import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { changePassword, getMe, getMyPermissions, login, register } from './auth.controller.js';

const router = Router();

router.post('/login', login);
router.post('/register', register);
router.get('/me', authenticate, getMe);
router.get('/my-permissions', authenticate, getMyPermissions);
router.post('/change-password', authenticate, changePassword);

export default router;
