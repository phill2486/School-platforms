/**
 * Password Service Unit Tests
 * 
 * Tests password hashing, verification, and validation functionality
 */

import {
  hashPassword,
  verifyPassword,
  validatePasswordStrength,
  isHashSecure,
  getHashRounds,
  PASSWORD_REQUIREMENTS,
} from '../password';

describe('Password Service', () => {
  describe('validatePasswordStrength', () => {
    it('should accept valid passwords', () => {
      const result = validatePasswordStrength('Password123');
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should reject passwords shorter than 8 characters', () => {
      const result = validatePasswordStrength('Pass1');
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Password must be at least 8 characters');
    });

    it('should reject passwords without uppercase letters', () => {
      const result = validatePasswordStrength('password123');
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Password must contain at least one uppercase letter');
    });

    it('should reject passwords without lowercase letters', () => {
      const result = validatePasswordStrength('PASSWORD123');
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Password must contain at least one lowercase letter');
    });

    it('should reject passwords without numbers', () => {
      const result = validatePasswordStrength('PasswordABC');
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Password must contain at least one number');
    });

    it('should return multiple errors for passwords with multiple issues', () => {
      const result = validatePasswordStrength('pass');
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(1);
    });
  });

  describe('hashPassword', () => {
    it('should hash a valid password', async () => {
      const password = 'SecurePass123';
      const hash = await hashPassword(password);
      
      expect(hash).toBeDefined();
      expect(hash).not.toBe(password);
      expect(hash.startsWith('$2')).toBe(true);
    });

    it('should create different hashes for the same password', async () => {
      const password = 'SecurePass123';
      const hash1 = await hashPassword(password);
      const hash2 = await hashPassword(password);
      
      expect(hash1).not.toBe(hash2);
    });

    it('should use minimum 12 salt rounds', async () => {
      const password = 'SecurePass123';
      const hash = await hashPassword(password);
      const rounds = getHashRounds(hash);
      
      expect(rounds).toBeGreaterThanOrEqual(12);
    });

    it('should reject empty passwords', async () => {
      await expect(hashPassword('')).rejects.toThrow('Password cannot be empty');
    });

    it('should reject weak passwords', async () => {
      await expect(hashPassword('weak')).rejects.toThrow('Password does not meet requirements');
    });
  });

  describe('verifyPassword', () => {
    it('should verify correct password', async () => {
      const password = 'SecurePass123';
      const hash = await hashPassword(password);
      const isValid = await verifyPassword(password, hash);
      
      expect(isValid).toBe(true);
    });

    it('should reject incorrect password', async () => {
      const password = 'SecurePass123';
      const hash = await hashPassword(password);
      const isValid = await verifyPassword('WrongPass123', hash);
      
      expect(isValid).toBe(false);
    });

    it('should reject empty password', async () => {
      const hash = await hashPassword('SecurePass123');
      const isValid = await verifyPassword('', hash);
      
      expect(isValid).toBe(false);
    });

    it('should reject empty hash', async () => {
      const isValid = await verifyPassword('SecurePass123', '');
      
      expect(isValid).toBe(false);
    });

    it('should handle invalid hash format gracefully', async () => {
      const isValid = await verifyPassword('SecurePass123', 'invalid-hash');
      
      expect(isValid).toBe(false);
    });
  });

  describe('isHashSecure', () => {
    it('should return true for hashes with 12+ rounds', async () => {
      const hash = await hashPassword('SecurePass123');
      expect(isHashSecure(hash)).toBe(true);
    });

    it('should return false for invalid hash format', () => {
      expect(isHashSecure('invalid-hash')).toBe(false);
    });

    it('should return false for empty hash', () => {
      expect(isHashSecure('')).toBe(false);
    });
  });

  describe('getHashRounds', () => {
    it('should extract rounds from valid hash', async () => {
      const hash = await hashPassword('SecurePass123');
      const rounds = getHashRounds(hash);
      
      expect(rounds).toBe(12);
    });

    it('should return null for invalid hash', () => {
      expect(getHashRounds('invalid-hash')).toBeNull();
    });

    it('should return null for empty hash', () => {
      expect(getHashRounds('')).toBeNull();
    });
  });

  describe('Edge Cases', () => {
    it('should handle passwords with special characters', async () => {
      const password = 'Secure@Pass#123!';
      const hash = await hashPassword(password);
      const isValid = await verifyPassword(password, hash);
      
      expect(isValid).toBe(true);
    });

    it('should handle long passwords', async () => {
      const password = 'A'.repeat(50) + 'a1';
      const hash = await hashPassword(password);
      const isValid = await verifyPassword(password, hash);
      
      expect(isValid).toBe(true);
    });

    it('should handle passwords with unicode characters', async () => {
      const password = 'Pässwörd123';
      const hash = await hashPassword(password);
      const isValid = await verifyPassword(password, hash);
      
      expect(isValid).toBe(true);
    });
  });
});
