#!/usr/bin/env node

/**
 * Simple Super Admin Creation Script (JavaScript)
 * 
 * A simplified version that works with plain Node.js without TypeScript compilation.
 * This script creates a super admin user using direct SQL queries.
 * 
 * Usage:
 *   node scripts/create-super-admin-simple.js
 */

const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const readline = require('readline');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env file if it exists
function loadEnvFile() {
  const envPath = path.join(__dirname, '..', '.env');
  console.log(`🔍 Looking for .env file at: ${envPath}`);
  
  if (fs.existsSync(envPath)) {
    console.log('✓ Found .env file, loading variables...');
    const envContent = fs.readFileSync(envPath, 'utf8');
    let loadedCount = 0;
    
    envContent.split('\n').forEach(line => {
      const trimmedLine = line.trim();
      if (trimmedLine && !trimmedLine.startsWith('#')) {
        const equalIndex = trimmedLine.indexOf('=');
        if (equalIndex > 0) {
          const key = trimmedLine.substring(0, equalIndex).trim();
          const value = trimmedLine.substring(equalIndex + 1).trim().replace(/^["']|["']$/g, '');
          if (key && value) {
            process.env[key] = value;
            loadedCount++;
            if (key === 'DATABASE_URL') {
              console.log(`✓ Loaded DATABASE_URL: ${value.substring(0, 20)}...`);
            }
          }
        }
      }
    });
    
    console.log(`✓ Loaded ${loadedCount} environment variables`);
  } else {
    console.log('❌ .env file not found!');
    console.log('Please ensure .env file exists in the project root with DATABASE_URL');
  }
}

// Load environment variables
loadEnvFile();

// Password requirements
const PASSWORD_REQUIREMENTS = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
};

function validatePasswordStrength(password) {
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

async function hashPassword(password) {
  const validation = validatePasswordStrength(password);
  if (!validation.isValid) {
    throw new Error(`Password requirements not met: ${validation.errors.join(', ')}`);
  }

  return await bcrypt.hash(password, 12);
}

function generateUserId() {
  return `user_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
}

async function createDatabaseConnection() {
  const databaseUrl = process.env.DATABASE_URL;
  
  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is not set. Check .env file.');
  }

  console.log('🔄 Creating database connection...');
  const connection = await mysql.createConnection(databaseUrl);
  
  // Test connection using a simple query
  try {
    await connection.execute('SELECT 1 as test');
    console.log('✓ Database connection successful');
  } catch (error) {
    console.error('✗ Database connection failed:', error);
    await connection.end();
    throw error;
  }

  return connection;
}

async function createSystemSchool(connection) {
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

  await connection.execute(systemSchoolSql, systemSchoolData);
}

async function checkEmailExists(connection, email) {
  const [rows] = await connection.execute(
    'SELECT COUNT(*) as count FROM users WHERE email = ?',
    [email]
  );
  return rows[0].count > 0;
}

async function createSuperAdmin(email, password, name) {
  let connection;
  
  try {
    console.log('🔄 Connecting to database...');
    connection = await createDatabaseConnection();
    
    console.log('🔄 Checking if email already exists...');
    const emailExists = await checkEmailExists(connection, email);
    if (emailExists) {
      throw new Error(`Email ${email} already exists in the system`);
    }
    
    console.log('🔄 Creating system school (if not exists)...');
    await createSystemSchool(connection);
    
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
    
    await connection.execute(userSql, userData);
    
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
    
  } catch (error) {
    console.error('\n❌ Failed to create super admin:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

function promptUser(question) {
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

async function main() {
  console.log('🚀 Super Admin Creation Script (Simple)');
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

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

// Handle script execution
if (require.main === module) {
  main();
}

module.exports = { createSuperAdmin, validatePasswordStrength, hashPassword };