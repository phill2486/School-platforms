/**
 * Password Hashing Service
 * 
 * Provides secure password hashing and verification using bcrypt.
 * Implements password strength validation according to security requirements.
 * 
 * Requirements: 1.3, 7.1, 7.2, 7.4
 */

import bcrypt from 'bcryptjs';

/**
 * Minimum bcrypt salt rounds for password hashing
 * Using 12 rounds as per security requirements
 */
const SALT_ROUNDS = 12;

/**
 * Password strength requirements
 */
export const PASSWORD_REQUIREMENTS = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
} as const;

/**
 * Password validation result
 */
export interface PasswordValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Validates password strength according to security requirements
 * 
 * Requirements:
 * - Minimum 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * 
 * @param password - The password to validate
 * @returns Validation result with errors if any
 */
export function validatePasswordStrength(password: string): PasswordValidationResult {
  const errors: string[] = [];

  if (password.length < PASSWORD_REQUIREMENTS.minLength) {
    errors.push(`Password must be at least ${PASSWORD_REQUIREMENTS.minLength} characters`);
  }

  if (PASSWORD_REQUIREMENTS.requireUppercase && !/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (PASSWORD_REQUIREMENTS.requireLowercase && !/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (PASSWORD_REQUIREMENTS.requireNumber && !/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Hashes a password using bcrypt with minimum 12 rounds
 * 
 * @param password - The plain text password to hash
 * @returns Promise resolving to the hashed password
 * @throws Error if password is empty or hashing fails
 */
export async function hashPassword(password: string): Promise<string> {
  if (!password || password.length === 0) {
    throw new Error('Password cannot be empty');
  }

  // Validate password strength before hashing
  const validation = validatePasswordStrength(password);
  if (!validation.isValid) {
    throw new Error(`Password does not meet requirements: ${validation.errors.join(', ')}`);
  }

  try {
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    return hash;
  } catch (error) {
    throw new Error(`Failed to hash password: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Verifies a password against a bcrypt hash
 * 
 * @param password - The plain text password to verify
 * @param hash - The bcrypt hash to verify against
 * @returns Promise resolving to true if password matches, false otherwise
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  if (!password || !hash) {
    return false;
  }

  try {
    return await bcrypt.compare(password, hash);
  } catch (error) {
    // Log error but don't expose details to caller
    console.error('Password verification error:', error);
    return false;
  }
}

/**
 * Checks if a hash was created with the minimum required salt rounds
 * 
 * @param hash - The bcrypt hash to check
 * @returns True if hash uses minimum required rounds, false otherwise
 */
export function isHashSecure(hash: string): boolean {
  try {
    // Bcrypt hash format: $2a$rounds$salthash
    const match = hash.match(/^\$2[aby]\$(\d{2})\$/);
    if (!match) {
      return false;
    }

    const rounds = parseInt(match[1], 10);
    return rounds >= SALT_ROUNDS;
  } catch (error) {
    return false;
  }
}

/**
 * Gets the number of rounds used in a bcrypt hash
 * 
 * @param hash - The bcrypt hash to analyze
 * @returns Number of rounds, or null if hash is invalid
 */
export function getHashRounds(hash: string): number | null {
  try {
    const match = hash.match(/^\$2[aby]\$(\d{2})\$/);
    if (!match) {
      return null;
    }
    return parseInt(match[1], 10);
  } catch (error) {
    return null;
  }
}
