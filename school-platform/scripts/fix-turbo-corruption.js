#!/usr/bin/env node

/**
 * Fix Turbo Cache Corruption Script
 * 
 * This script fixes the corrupted Turbopack cache that causes:
 * - "Failed to restore task data (corrupted database or bug)"
 * - "Unable to open static sorted file" errors
 * - Thread panics in tokio-runtime-worker
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔧 Fixing Turbo Cache Corruption...\n');

// Paths to clean
const pathsToClean = [
  '.next',
  'node_modules/.cache',
  '.turbo',
  '.next/cache',
  '.next/static',
  '.next/server',
  '.next/trace'
];

function removeDirectory(dirPath) {
  try {
    if (fs.existsSync(dirPath)) {
      console.log(`🗑️  Removing: ${dirPath}`);
      
      // Use different commands based on platform
      if (process.platform === 'win32') {
        execSync(`rmdir /s /q "${dirPath}"`, { stdio: 'inherit' });
      } else {
        execSync(`rm -rf "${dirPath}"`, { stdio: 'inherit' });
      }
      
      console.log(`✅ Removed: ${dirPath}`);
    } else {
      console.log(`⏭️  Skipped (not found): ${dirPath}`);
    }
  } catch (error) {
    console.log(`⚠️  Warning: Could not remove ${dirPath}: ${error.message}`);
  }
}

function main() {
  console.log('Starting cache cleanup...\n');
  
  // Clean all cache directories
  pathsToClean.forEach(removeDirectory);
  
  console.log('\n🧹 Clearing npm cache...');
  try {
    execSync('npm cache clean --force', { stdio: 'inherit' });
    console.log('✅ npm cache cleared');
  } catch (error) {
    console.log(`⚠️  Warning: Could not clear npm cache: ${error.message}`);
  }
  
  console.log('\n🔄 Reinstalling dependencies...');
  try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies reinstalled');
  } catch (error) {
    console.log(`❌ Error reinstalling dependencies: ${error.message}`);
    process.exit(1);
  }
  
  console.log('\n✨ Cache corruption fixed!');
  console.log('\n📋 Next steps:');
  console.log('1. Run: npm run dev:safe (without turbo first)');
  console.log('2. If that works, try: npm run dev:fast (with turbo)');
  console.log('3. If issues persist, use: npm run dev:safe permanently');
}

main();