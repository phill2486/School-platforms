/**
 * Password Service Integration Examples
 * 
 * This file demonstrates how to use the password service with the user repository.
 * These are example patterns - not meant to be executed directly.
 */

import { hashPassword, verifyPassword, validatePasswordStrength } from './password';
import { UserRepository } from '../db/repositories';
import { CreateUserSchema } from '../db/validation';

/**
 * Example: Creating a new user with password hashing
 */
export async function createUserExample() {
  // 1. Validate user input (includes password strength validation)
  const userData = CreateUserSchema.parse({
    school_id: 'school1',
    email: 'admin@school.com',
    password: 'SecurePass123',
    role: 'school_admin',
    name: 'Admin User',
    is_active: true,
  });

  // 2. Hash the password
  const passwordHash = await hashPassword(userData.password);

  // 3. Create user with hashed password
  const userId = await UserRepository.create({
    school_id: userData.school_id,
    email: userData.email,
    password_hash: passwordHash,
    role: userData.role,
    name: userData.name,
    is_active: userData.is_active,
  });

  return userId;
}

/**
 * Example: Authenticating a user
 */
export async function authenticateUserExample(email: string, password: string, schoolId: string) {
  // 1. Find user by email and school
  const user = await UserRepository.getByEmail(email, schoolId);
  
  if (!user) {
    // Return generic error to prevent user enumeration
    return { success: false, error: 'Invalid email or password' };
  }

  // 2. Verify password
  const isValid = await verifyPassword(password, user.password_hash);
  
  if (!isValid) {
    return { success: false, error: 'Invalid email or password' };
  }

  // 3. Return user data (without password hash)
  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      school_id: user.school_id,
    },
  };
}

/**
 * Example: Updating a user's password
 */
export async function updatePasswordExample(userId: string, newPassword: string) {
  // 1. Validate new password strength
  const validation = validatePasswordStrength(newPassword);
  
  if (!validation.isValid) {
    return {
      success: false,
      errors: validation.errors,
    };
  }

  // 2. Hash the new password
  const passwordHash = await hashPassword(newPassword);

  // 3. Update in database
  await UserRepository.updatePassword(userId, passwordHash);

  return { success: true };
}

/**
 * Example: Password reset flow
 */
export async function resetPasswordExample(email: string, schoolId: string, newPassword: string) {
  // 1. Find user
  const user = await UserRepository.getByEmail(email, schoolId);
  
  if (!user) {
    // Return success even if user not found (prevent user enumeration)
    return { success: true };
  }

  // 2. Validate new password
  const validation = validatePasswordStrength(newPassword);
  
  if (!validation.isValid) {
    return {
      success: false,
      errors: validation.errors,
    };
  }

  // 3. Hash and update password
  const passwordHash = await hashPassword(newPassword);
  await UserRepository.updatePassword(user.id, passwordHash);

  return { success: true };
}

/**
 * Example: Validating password before submission
 */
export function validatePasswordClientSide(password: string) {
  const validation = validatePasswordStrength(password);
  
  return {
    isValid: validation.isValid,
    errors: validation.errors,
    // Can be used to show real-time feedback to users
  };
}
