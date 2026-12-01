import { Router } from 'express';
import { z } from 'zod';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { validateBody } from '../../middlewares/validate.middleware.js';
import { changePassword, getMe, getMyPermissions, login, register } from './auth.controller.js';

const router = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().optional(),
  role: z.string().optional(),
  organizationId: z.string().optional().nullable(),
});

router.post('/login', validateBody(loginSchema), login);
router.post('/register', validateBody(registerSchema), register);
router.get('/me', authenticate, getMe);
router.get('/my-permissions', authenticate, getMyPermissions);
router.post('/change-password', authenticate, changePassword);

export default router;
