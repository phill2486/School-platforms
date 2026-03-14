#!/usr/bin/env node

/**
 * Super Admin Verification Script
 * 
 * Verifies that super admin users exist and are properly configured.
 * This script checks database records and validates the setup.
 * 
 * Usage:
 *   npx ts-node scripts/verify-super-admin.ts
 *   
 * Or check specific email:
 *   EMAIL=admin@example.com npx ts-node scripts/verify-super-admin.ts
 */

import { getPool } from '../lib/db/connection';
import type { Pool } from 'mysql2/promise';

interface SuperAdminUser {
  id: string;
  email: string;
  name: string;
  school_id: string;
  role: string;
  is_active: boolean;
  created_at: Date;
}

async function verifyDatabase(pool: Pool): Promise<void> {
  console.log('🔍 Verifying database tables...');
  
  // Check if users table exists
  try {
    const [tables] = await pool.execute("SHOW TABLES LIKE 'users'") as [any[], any];
    if (tables.length === 0) {
      throw new Error('Users table does not exist. Run migrations first.');
    }
    console.log('✅ Users table exists');
  } catch (error: any) {
    throw new Error(`Database verification failed: ${error?.message || error}`);
  }

  // Check if schools table exists
  try {
    const [tables] = await pool.execute("SHOW TABLES LIKE 'schools'") as [any[], any];
    if (tables.length === 0) {
      throw new Error('Schools table does not exist. Run migrations first.');
    }
    console.log('✅ Schools table exists');
  } catch (error: any) {
    throw new Error(`Database verification failed: ${error?.message || error}`);
  }
}

async function checkSystemSchool(pool: Pool): Promise<boolean> {
  console.log('\n🏫 Checking system school...');
  
  const [rows] = await pool.execute(
    'SELECT * FROM schools WHERE id = ?',
    ['system']
  ) as [any[], any];
  
  if (rows.length === 0) {
    console.log('⚠️  System school not found');
    return false;
  }
  
  const school = rows[0];
  console.log('✅ System school exists');
  console.log(`   Name: ${school.name}`);
  console.log(`   Type: ${school.type}`);
  console.log(`   Email: ${school.email}`);
  
  return true;
}

async function getAllSuperAdmins(pool: Pool): Promise<SuperAdminUser[]> {
  console.log('\n👑 Checking super admin users...');
  
  const [rows] = await pool.execute(
    'SELECT id, email, name, school_id, role, is_active, created_at FROM users WHERE role = ?',
    ['super_admin']
  ) as [SuperAdminUser[], any];
  
  if (rows.length === 0) {
    console.log('❌ No super admin users found');
    return [];
  }
  
  console.log(`✅ Found ${rows.length} super admin user(s):`);
  
  rows.forEach((user: SuperAdminUser, index: number) => {
    console.log(`\n   ${index + 1}. Super Admin Details:`);
    console.log(`      ID: ${user.id}`);
    console.log(`      Email: ${user.email}`);
    console.log(`      Name: ${user.name}`);
    console.log(`      School ID: ${user.school_id}`);
    console.log(`      Role: ${user.role}`);
    console.log(`      Active: ${user.is_active ? 'Yes' : 'No'}`);
    console.log(`      Created: ${user.created_at}`);
  });
  
  return rows;
}

async function checkSpecificEmail(pool: Pool, email: string): Promise<SuperAdminUser | null> {
  console.log(`\n🔍 Checking specific email: ${email}`);
  
  const [rows] = await pool.execute(
    'SELECT id, email, name, school_id, role, is_active, created_at FROM users WHERE email = ?',
    [email]
  ) as [SuperAdminUser[], any];
  
  if (rows.length === 0) {
    console.log('❌ User not found with this email');
    return null;
  }
  
  const user = rows[0];
  console.log('✅ User found:');
  console.log(`   ID: ${user.id}`);
  console.log(`   Email: ${user.email}`);
  console.log(`   Name: ${user.name}`);
  console.log(`   School ID: ${user.school_id}`);
  console.log(`   Role: ${user.role}`);
  console.log(`   Active: ${user.is_active ? 'Yes' : 'No'}`);
  console.log(`   Created: ${user.created_at}`);
  
  if (user.role !== 'super_admin') {
    console.log('⚠️  Warning: User is not a super admin');
  }
  
  if (!user.is_active) {
    console.log('⚠️  Warning: User account is inactive');
  }
  
  return user;
}

async function checkAuthTables(pool: Pool): Promise<void> {
  console.log('\n🔐 Checking NextAuth.js tables...');
  
  const authTables = ['accounts', 'sessions', 'verification_tokens'];
  
  for (const tableName of authTables) {
    try {
      const [tables] = await pool.execute(`SHOW TABLES LIKE '${tableName}'`) as [any[], any];
      if (tables.length > 0) {
        console.log(`✅ ${tableName} table exists`);
      } else {
        console.log(`⚠️  ${tableName} table missing (optional for JWT sessions)`);
      }
    } catch (error: any) {
      console.log(`❌ Error checking ${tableName}: ${error?.message || error}`);
    }
  }
}

async function generateLoginInstructions(superAdmins: SuperAdminUser[]): Promise<void> {
  if (superAdmins.length === 0) {
    console.log('\n📋 Setup Instructions:');
    console.log('1. Run: node scripts/create-super-admin.js');
    console.log('2. Follow the prompts to create a super admin user');
    console.log('3. Run this verification script again');
    return;
  }
  
  console.log('\n📋 Login Instructions:');
  console.log('1. Start your development server: npm run dev');
  console.log('2. Navigate to: http://localhost:3000/admin/login');
  console.log('3. Use any of the super admin credentials above');
  console.log('4. You will be redirected to: http://localhost:3000/admin/dashboard');
  
  console.log('\n🎯 Super Admin Features:');
  console.log('- Access all schools via school selector');
  console.log('- Manage programs, events, gallery for any school');
  console.log('- View admissions and contact submissions');
  console.log('- Edit school settings and profiles');
  console.log('- Create and manage other admin users');
  
  console.log('\n🔧 Troubleshooting:');
  console.log('- If login fails, check password requirements');
  console.log('- Ensure NEXTAUTH_SECRET is set in environment');
  console.log('- Check database connection in .env file');
  console.log('- Verify user is_active = true');
}

async function main(): Promise<void> {
  console.log('🔍 Super Admin Verification Script');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  let pool;
  
  try {
    console.log('🔄 Connecting to database...');
    pool = await getPool();
    console.log('✅ Database connection successful');
    
    // Verify database structure
    await verifyDatabase(pool);
    
    // Check system school
    await checkSystemSchool(pool);
    
    // Check NextAuth tables
    await checkAuthTables(pool);
    
    // Get all super admins
    const superAdmins = await getAllSuperAdmins(pool);
    
    // Check specific email if provided
    const specificEmail = process.env.EMAIL;
    if (specificEmail) {
      await checkSpecificEmail(pool, specificEmail);
    }
    
    // Generate instructions
    await generateLoginInstructions(superAdmins);
    
    console.log('\n✅ Verification completed successfully!');
    
  } catch (error: any) {
    console.error('\n❌ Verification failed:', error?.message || error);
    process.exit(1);
  } finally {
    if (pool) {
      await pool.end();
    }
  }
}

// Handle script execution
if (require.main === module) {
  main();
}

export { 
  verifyDatabase, 
  checkSystemSchool, 
  getAllSuperAdmins, 
  checkSpecificEmail 
};