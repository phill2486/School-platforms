/**
 * Authentication Module
 * 
 * Exports authentication-related services and utilities
 */

export {
  hashPassword,
  verifyPassword,
  validatePasswordStrength,
  isHashSecure,
  getHashRounds,
  PASSWORD_REQUIREMENTS,
  type PasswordValidationResult,
} from './password';

export { authOptions } from './config';

export {
  getSession,
  getCurrentUser,
  isAuthenticated,
  hasRole,
  isSuperAdmin,
  isSchoolAdmin,
  isEditor,
  canAccessSchool,
  requireAuth,
  requireRole,
  requireSuperAdmin,
  requireSchoolAccess,
} from './session';
