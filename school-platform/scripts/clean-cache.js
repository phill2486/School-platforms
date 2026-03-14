#!/usr/bin/env node

/**
 * Cross-platform Cache Cleaning Script
 * 
 * This script cleans build caches across different operating systems
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🧹 Cleaning build cache...');

const cacheDirs = ['.next', 'node_modules/.cache', '.turbo', 'out', 'dist'];

function cleanDirectory(dir) {
  if (!fs.existsSync(dir)) {
    return false;
  }

  try {
    if (process.platform === 'win32') {
      // Windows
      execSync(`rmdir /s /q "${dir}"`, { stdio: 'ignore' });
    } else {
      // Unix/Linux/Mac
      execSync(`rm -rf "${dir}"`, { stdio: 'ignore' });
    }
    return true;
  } catch (error) {
    return false;
  }
}

let cleaned = 0;
let failed = 0;

for (const dir of cacheDirs) {
  process.stdout.write(`  Cleaning ${dir}... `);
  
  if (cleanDirectory(dir)) {
    console.log('✓');
    cleaned++;
  } else {
    console.log('⊘ (not found or in use)');
    failed++;
  }
}

console.log(`\n✅ Cache cleaning completed!`);
console.log(`   Cleaned: ${cleaned} directories`);
if (failed > 0) {
  console.log(`   Skipped: ${failed} directories (not found or in use)`);
}

console.log('\n💡 Tip: If some directories couldn\'t be cleaned, they might be in use.');
console.log('   Try closing your development server and running this again.');