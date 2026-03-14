#!/usr/bin/env node

/**
 * Test Super Admin Creation Script
 * 
 * This script creates a super admin user using predefined credentials
 * for testing purposes. It uses the same logic as the main script
 * but with hardcoded values to avoid interactive prompts.
 */

const { createSuperAdmin } = require('./create-super-admin-simple.js');

async function testCreateSuperAdmin() {
  console.log('🧪 Testing Super Admin Creation');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  const testCredentials = {
    email: 'kirabamarkphillip@gmail.com',
    password: 'Phill#123',
    name: 'Mark'
  };

  console.log('🔄 Using test credentials:');
  console.log(`📧 Email: ${testCredentials.email}`);
  console.log(`👤 Name: ${testCredentials.name}`);
  console.log(`🔑 Password: ${'*'.repeat(testCredentials.password.length)}`);
  console.log('');

  try {
    await createSuperAdmin(
      testCredentials.email,
      testCredentials.password,
      testCredentials.name
    );
    
    console.log('\n🎉 Test completed successfully!');
    console.log('You can now login at: http://localhost:3000/admin/login');
    
  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    process.exit(1);
  }
}

// Run the test
if (require.main === module) {
  testCreateSuperAdmin();
}