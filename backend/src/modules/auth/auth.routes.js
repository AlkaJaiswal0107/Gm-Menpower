import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { validateBody } from '../../middlewares/validate.middleware.js';
import { changePasswordSchema, loginSchema, registerSchema } from '../../validators/auth.validator.js';
import { changePassword, getMe, getMyPermissions, login, register } from './auth.controller.js';

const router = Router();

router.post('/login', validateBody(loginSchema), login);
router.post('/register', validateBody(registerSchema), register);
router.get('/me', authenticate, getMe);
router.get('/my-permissions', authenticate, getMyPermissions);
router.post('/change-password', authenticate, validateBody(changePasswordSchema), changePassword);

export default router;
