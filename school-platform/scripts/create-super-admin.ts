#!/usr/bin/env node

/**
 * Super Admin Creation Script
 * 
 * Creates a super admin user for the school platform.
 * This script handles password hashing and database insertion.
 * 
 * Usage:
 *   npx ts-node scripts/create-super-admin.ts
 *   
 * Or with custom values:
 *   EMAIL=admin@example.com PASSWORD=MyPassword123! NAME="John Doe" npx ts-node scripts/create-super-admin.ts
 */

import readline from 'readline';
import bcrypt from 'bcryptjs';
import { getPool } from '../lib/db/connection';
import type { Pool } from 'mysql2/promise';

interface PasswordValidationResult {
  isValid: boolean;
  errors: string[];
}

// Password validation
const PASSWORD_REQUIREMENTS = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
};

function validatePasswordStrength(password: string): PasswordValidationResult {
  const errors = [];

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

async function hashPassword(password: string): Promise<string> {
  const validation = validatePasswordStrength(password);
  if (!validation.isValid) {
    throw new Error(`Password requirements not met: ${validation.errors.join(', ')}`);
  }

  return await bcrypt.hash(password, 12);
}

function generateUserId(): string {
  return `user_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
}

async function createSystemSchool(pool: Pool): Promise<void> {
  const systemSchoolSql = `
    INSERT IGNORE INTO schools (
      id, name, type, city, theme_id, tagline, about,
      primary_color, secondary_color, logo, hero_image,
      email, phone, address
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const systemSchoolData = [
    'system',
    'System Administration',
    'primary',
    'Kampala',
    'theme1',
    'Platform Management',
    'System administration school for super admins',
    '#1e40af',
    '#3b82f6',
    '/images/system-logo.png',
    '/images/system-hero.jpg',
    'admin@schoolplatform.com',
    '+256-XXX-XXXXXX',
    'System Administration Office'
  ];

  await pool.execute(systemSchoolSql, systemSchoolData);
}

async function checkEmailExists(pool: Pool, email: string): Promise<boolean> {
  const [rows] = await pool.execute(
    'SELECT COUNT(*) as count FROM users WHERE email = ?',
    [email]
  ) as [any[], any];
  return rows[0].count > 0;
}

async function createSuperAdmin(email: string, password: string, name: string): Promise<void> {
  let pool;
  
  try {
    console.log('🔄 Connecting to database...');
    pool = await getPool();
    
    console.log('🔄 Checking if email already exists...');
    const emailExists = await checkEmailExists(pool, email);
    if (emailExists) {
      throw new Error(`Email ${email} already exists in the system`);
    }
    
    console.log('🔄 Creating system school (if not exists)...');
    await createSystemSchool(pool);
    
    console.log('🔄 Hashing password...');
    const passwordHash = await hashPassword(password);
    
    console.log('🔄 Creating super admin user...');
    const userId = generateUserId();
    
    const userSql = `
      INSERT INTO users (
        id, school_id, email, password_hash, role, name, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    
    const userData = [
      userId,
      'system',
      email,
      passwordHash,
      'super_admin',
      name,
      true
    ];
    
    await pool.execute(userSql, userData);
    
    console.log('\n✅ Super admin created successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`👤 User ID: ${userId}`);
    console.log(`📧 Email: ${email}`);
    console.log(`🔑 Password: ${password}`);
    console.log(`👑 Role: super_admin`);
    console.log(`🏫 School: system`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n📋 Next Steps:');
    console.log('1. Navigate to: http://localhost:3000/admin/login');
    console.log('2. Login with the email and password above');
    console.log('3. You will have access to all schools and admin features');
    console.log('\n⚠️  Security Note:');
    console.log('- Store these credentials securely');
    console.log('- Consider changing the password after first login');
    console.log('- This account has full system access');
    
  } catch (error: any) {
    console.error('\n❌ Failed to create super admin:', error?.message || error);
    process.exit(1);
  } finally {
    if (pool) {
      await pool.end();
    }
  }
}

function promptUser(question: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

async function main(): Promise<void> {
  console.log('🚀 Super Admin Creation Script');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  try {
    // Get values from environment variables or prompt user
    let email = process.env.EMAIL;
    let password = process.env.PASSWORD;
    let name = process.env.NAME;

    if (!email) {
      email = await promptUser('📧 Enter super admin email: ');
      if (!email) {
        throw new Error('Email is required');
      }
    }

    if (!password) {
      password = await promptUser('🔑 Enter super admin password: ');
      if (!password) {
        throw new Error('Password is required');
      }
    }

    if (!name) {
      name = await promptUser('👤 Enter super admin name: ');
      if (!name) {
        throw new Error('Name is required');
      }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }

    // Show password requirements
    console.log('\n📋 Password Requirements:');
    console.log('- Minimum 8 characters');
    console.log('- At least one uppercase letter');
    console.log('- At least one lowercase letter');
    console.log('- At least one number');

    // Validate password
    const validation = validatePasswordStrength(password);
    if (!validation.isValid) {
      console.log('\n❌ Password validation failed:');
      validation.errors.forEach(error => console.log(`  - ${error}`));
      process.exit(1);
    }

    console.log('\n🔄 Creating super admin with:');
    console.log(`📧 Email: ${email}`);
    console.log(`👤 Name: ${name}`);
    console.log(`🔑 Password: ${'*'.repeat(password.length)}`);

    await createSuperAdmin(email, password, name);

  } catch (error: any) {
    console.error('\n❌ Error:', error?.message || error);
    process.exit(1);
  }
}

// Handle script execution
if (require.main === module) {
  main();
}

export { createSuperAdmin, validatePasswordStrength, hashPassword };