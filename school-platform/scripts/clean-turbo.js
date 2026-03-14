#!/usr/bin/env node

/**
 * Turbo Cache Cleaning Script
 * 
 * This script specifically cleans Turbo-related caches that can become corrupted
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🧹 Cleaning Turbo cache and related files...');

const turboDirs = [
  '.turbo',
  '.next',
  'node_modules/.cache',
  path.join(process.env.APPDATA || process.env.HOME || '.', '.turbo'),
  path.join(process.env.LOCALAPPDATA || process.env.HOME || '.', '.turbo'),
];

function cleanDirectory(dir) {
  if (!fs.existsSync(dir)) {
    return false;
  }

  try {
    if (process.platform === 'win32') {
      execSync(`rmdir /s /q "${dir}"`, { stdio: 'ignore' });
    } else {
      execSync(`rm -rf "${dir}"`, { stdio: 'ignore' });
    }
    return true;
  } catch (error) {
    return false;
  }
}

let cleaned = 0;

for (const dir of turboDirs) {
  if (dir.includes('APPDATA') || dir.includes('HOME')) {
    // Skip global cache directories that might not exist
    continue;
  }
  
  process.stdout.write(`  Cleaning ${dir}... `);
  
  if (cleanDirectory(dir)) {
    console.log('✓');
    cleaned++;
  } else {
    console.log('⊘ (not found or in use)');
  }
}

console.log(`\n✅ Turbo cache cleaning completed!`);
console.log(`   Cleaned: ${cleaned} directories`);

console.log('\n💡 Next steps:');
console.log('   1. Try: npm run dev:fast');
console.log('   2. If issues persist: npm run dev:safe');
console.log('   3. For memory issues: npm run dev:safe:memory');