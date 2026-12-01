import bcrypt from 'bcryptjs';
import { prisma } from '../../config/prisma.js';
import { asyncHandler, created, fail, ok } from '../../utils/apiResponse.js';
import { loginUser, registerUser } from './auth.service.js';

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return fail(res, 'Email and password are required', 400);
  }
  const result = await loginUser({ email, password });
  return ok(res, result);
});

export const register = asyncHandler(async (req, res) => {
  const { email, password, name, role, organizationId } = req.body;
  if (!email || !password) {
    return fail(res, 'Email and password are required', 400);
  }
  const result = await registerUser({ email, password, name, role, organizationId });
  return created(res, result);
});

export const getMe = asyncHandler(async (req, res) => {
  const { passwordHash: _ignored, ...safeUser } = req.user;
  return ok(res, safeUser);
});

export const getMyPermissions = asyncHandler(async (req, res) => {
  const role = String(req.user.role || 'EMPLOYEE').toUpperCase();
  const isSuperAdmin = role === 'SUPERADMIN';
  const isFullAccess = isSuperAdmin || role === 'ADMIN';

  return ok(res, {
    isSuperAdmin,
    role,
    roleName: isSuperAdmin ? 'Super Admin' : role,
    permissions: isFullAccess ? 'FULL_ACCESS' : {},
    entitlements: req.user.organization?.pricingPlan?.entitlements || [],
    planName: req.user.organization?.plan || 'Enterprise',
    landingPage: `/${role.toLowerCase()}/dashboard`,
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return fail(res, 'Current and new password are required', 400);
  }

  const isMatch = await bcrypt.compare(currentPassword, req.user.passwordHash);
  if (!isMatch) {
    return fail(res, 'Current password is incorrect', 400);
  }

  const passwordHash = await bcrypt.hash(newPassword, 10);
  await prisma.user.update({
    where: { id: req.user.id },
    data: { passwordHash },
  });

  return ok(res, { updated: true }, { message: 'Password updated successfully.' });
});
