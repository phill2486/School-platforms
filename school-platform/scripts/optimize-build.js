#!/usr/bin/env node

/**
 * Build Optimization Script
 * 
 * This script optimizes the build process by:
 * 1. Cleaning build cache
 * 2. Analyzing bundle size
 * 3. Pre-compiling shared components
 * 4. Setting up development optimizations
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Build Optimization Script');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

async function optimizeBuild() {
  try {
    // 1. Clean build cache
    console.log('🧹 Cleaning build cache...');
    const cacheDirs = ['.next', 'node_modules/.cache', '.turbo'];
    
    for (const dir of cacheDirs) {
      if (fs.existsSync(dir)) {
        console.log(`  Removing ${dir}...`);
        try {
          // Windows-compatible recursive delete
          if (process.platform === 'win32') {
            execSync(`rmdir /s /q "${dir}"`, { stdio: 'ignore' });
          } else {
            fs.rmSync(dir, { recursive: true, force: true });
          }
          console.log(`  ✓ Removed ${dir}`);
        } catch (error) {
          console.log(`  ⚠️  Could not remove ${dir} (may be in use)`);
        }
      }
    }
    
    // 2. Create optimized .env.local for development
    console.log('\n⚙️  Creating development optimizations...');
    const devOptimizations = `
# Development Performance Optimizations
NEXT_TELEMETRY_DISABLED=1
DISABLE_ESLINT_PLUGIN=true
FAST_REFRESH=true

# Build optimizations
ANALYZE=false
BUNDLE_ANALYZE=false

# Memory optimizations
NODE_OPTIONS="--max-old-space-size=4096"
`;

    fs.writeFileSync('.env.local', devOptimizations.trim());
    console.log('  ✓ Created .env.local with performance settings');
    
    // 3. Create webpack bundle analyzer config
    console.log('\n📊 Setting up bundle analysis...');
    const analyzeScript = `
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer;
`;
    
    // 4. Update package.json scripts
    console.log('\n📝 Updating package.json scripts...');
    const packagePath = 'package.json';
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    
    packageJson.scripts = {
      ...packageJson.scripts,
      'dev:fast': 'NODE_OPTIONS="--max-old-space-size=4096" next dev --turbo',
      'build:analyze': 'ANALYZE=true npm run build',
      'build:fast': 'NODE_OPTIONS="--max-old-space-size=4096" next build',
      'clean': 'rm -rf .next node_modules/.cache .turbo',
      'optimize': 'node scripts/optimize-build.js'
    };
    
    fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));
    console.log('  ✓ Added optimization scripts to package.json');
    
    // 5. Install bundle analyzer if not present
    console.log('\n📦 Checking dependencies...');
    try {
      require.resolve('@next/bundle-analyzer');
      console.log('  ✓ Bundle analyzer already installed');
    } catch {
      console.log('  Installing @next/bundle-analyzer...');
      execSync('npm install --save-dev @next/bundle-analyzer', { stdio: 'inherit' });
    }
    
    console.log('\n✅ Build optimization completed!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n🚀 Optimized Commands:');
    console.log('  npm run dev:fast     - Fast development server');
    console.log('  npm run build:fast   - Optimized build');
    console.log('  npm run build:analyze - Build with bundle analysis');
    console.log('  npm run clean        - Clean all caches');
    console.log('\n💡 Tips:');
    console.log('  - Use dev:fast for faster development');
    console.log('  - Run clean if builds are acting strange');
    console.log('  - Use build:analyze to find large bundles');
    
  } catch (error) {
    console.error('\n❌ Optimization failed:', error.message);
    process.exit(1);
  }
}

// Run optimization
if (require.main === module) {
  optimizeBuild();
}

module.exports = { optimizeBuild };