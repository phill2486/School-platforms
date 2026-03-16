#!/usr/bin/env node

/**
 * Admin Routing Test Script
 * 
 * Tests the admin routing fix to ensure:
 * - Admin login page is accessible
 * - School routes still work
 * - No 404 errors on admin paths
 */

const http = require('http');

console.log('🧪 Testing Admin Routing Fix...\n');

// Test URLs
const testUrls = [
  {
    path: '/admin/login',
    description: 'Admin Login Page',
    expectedStatus: 200,
    critical: true
  },
  {
    path: '/admin',
    description: 'Admin Root (should redirect)',
    expectedStatus: [302, 307, 200], // Redirect or OK
    critical: true
  },
  {
    path: '/greenhill-academy',
    description: 'School Route (should still work)',
    expectedStatus: 200,
    critical: false
  },
  {
    path: '/api/auth/session',
    description: 'NextAuth Session API',
    expectedStatus: 200,
    critical: true
  }
];

async function testUrl(url, expectedStatus, description) {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: url,
      method: 'GET',
      timeout: 5000
    };

    const req = http.request(options, (res) => {
      const isExpected = Array.isArray(expectedStatus) 
        ? expectedStatus.includes(res.statusCode)
        : res.statusCode === expectedStatus;

      resolve({
        url,
        description,
        status: res.statusCode,
        expected: expectedStatus,
        success: isExpected
      });
    });

    req.on('error', (err) => {
      resolve({
        url,
        description,
        status: 'ERROR',
        expected: expectedStatus,
        success: false,
        error: err.message
      });
    });

    req.on('timeout', () => {
      req.destroy();
      resolve({
        url,
        description,
        status: 'TIMEOUT',
        expected: expectedStatus,
        success: false,
        error: 'Request timed out'
      });
    });

    req.end();
  });
}

async function runTests() {
  console.log('Testing URLs...\n');
  
  const results = [];
  
  for (const test of testUrls) {
    const result = await testUrl(test.path, test.expectedStatus, test.description);
    results.push({ ...result, critical: test.critical });
    
    const status = result.success ? '✅' : '❌';
    const statusText = result.error ? `${result.status} (${result.error})` : result.status;
    
    console.log(`${status} ${result.description}`);
    console.log(`   URL: ${result.url}`);
    console.log(`   Status: ${statusText} (expected: ${Array.isArray(result.expected) ? result.expected.join(' or ') : result.expected})`);
    console.log('');
  }
  
  // Summary
  const totalTests = results.length;
  const passedTests = results.filter(r => r.success).length;
  const criticalTests = results.filter(r => r.critical).length;
  const passedCritical = results.filter(r => r.critical && r.success).length;
  
  console.log('📊 Test Summary:');
  console.log(`   Total Tests: ${passedTests}/${totalTests} passed`);
  console.log(`   Critical Tests: ${passedCritical}/${criticalTests} passed`);
  
  if (passedCritical === criticalTests) {
    console.log('\n🎉 All critical tests passed! Admin routing is working correctly.');
    console.log('\n📋 Next steps:');
    console.log('1. Navigate to: http://localhost:3000/admin/login');
    console.log('2. Use credentials: kirabamarkphillip@gmail.com / Phill#123');
    console.log('3. Should redirect to admin dashboard');
  } else {
    console.log('\n⚠️  Some critical tests failed. Please check the development server.');
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Ensure development server is running: npm run dev:windows:ps');
    console.log('2. Check for compilation errors in the terminal');
    console.log('3. Try clearing cache: npm run fix-turbo');
  }
}

// Check if server is running first
const serverCheck = http.request({
  hostname: 'localhost',
  port: 3000,
  path: '/',
  method: 'GET',
  timeout: 2000
}, (res) => {
  console.log('✅ Development server is running\n');
  runTests();
});

serverCheck.on('error', () => {
  console.log('❌ Development server is not running');
  console.log('\n🚀 Start the server first:');
  console.log('   npm run dev:windows:ps');
  console.log('   or');
  console.log('   npm run dev:safe');
  process.exit(1);
});

serverCheck.on('timeout', () => {
  serverCheck.destroy();
  console.log('❌ Development server is not responding');
  console.log('\n🔧 Try restarting the server:');
  console.log('   npm run fix-turbo');
  console.log('   npm run dev:windows:ps');
  process.exit(1);
});

serverCheck.end();