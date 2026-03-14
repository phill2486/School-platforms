#!/usr/bin/env node

/**
 * Database Setup Script
 * 
 * This script runs all necessary migrations to set up the database
 * for the school platform. It creates all required tables in the
 * correct order.
 */

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env file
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
    process.exit(1);
  }
}

// Database schema definitions
const SCHEMAS = {
  themes: `
    CREATE TABLE IF NOT EXISTS themes (
      id VARCHAR(50) PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      description TEXT,
      category ENUM('nursery', 'primary', 'secondary') NOT NULL,
      preview_image VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `,
  
  schools: `
    CREATE TABLE IF NOT EXISTS schools (
      id VARCHAR(50) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      type ENUM('nursery', 'primary', 'secondary') NOT NULL,
      city VARCHAR(100) NOT NULL,
      theme_id VARCHAR(50) NOT NULL,
      tagline TEXT,
      about TEXT,
      primary_color VARCHAR(7) DEFAULT '#1e40af',
      secondary_color VARCHAR(7) DEFAULT '#3b82f6',
      logo VARCHAR(255),
      hero_image VARCHAR(255),
      email VARCHAR(255),
      phone VARCHAR(20),
      address TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_schools_type (type),
      INDEX idx_schools_city (city),
      INDEX idx_schools_theme (theme_id)
    )
  `,
  
  programs: `
    CREATE TABLE IF NOT EXISTS programs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      school_id VARCHAR(50) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      duration VARCHAR(100),
      age_range VARCHAR(50),
      image VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
      INDEX idx_programs_school (school_id)
    )
  `,
  
  events: `
    CREATE TABLE IF NOT EXISTS events (
      id INT AUTO_INCREMENT PRIMARY KEY,
      school_id VARCHAR(50) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      date DATE NOT NULL,
      time TIME,
      location VARCHAR(255),
      image VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
      INDEX idx_events_school (school_id),
      INDEX idx_events_date (date)
    )
  `,
  
  gallery: `
    CREATE TABLE IF NOT EXISTS gallery (
      id INT AUTO_INCREMENT PRIMARY KEY,
      school_id VARCHAR(50) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      image VARCHAR(255) NOT NULL,
      category VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
      INDEX idx_gallery_school (school_id),
      INDEX idx_gallery_category (category)
    )
  `,
  
  users: `
    CREATE TABLE IF NOT EXISTS users (
      id VARCHAR(100) PRIMARY KEY,
      school_id VARCHAR(50) NOT NULL,
      email VARCHAR(255) NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('super_admin', 'school_admin', 'editor') NOT NULL DEFAULT 'editor',
      name VARCHAR(255) NOT NULL,
      is_active BOOLEAN DEFAULT true,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY unique_school_email (school_id, email),
      INDEX idx_users_email (email),
      INDEX idx_users_school (school_id),
      INDEX idx_users_role (role),
      FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
    )
  `,
  
  accounts: `
    CREATE TABLE IF NOT EXISTS accounts (
      id VARCHAR(255) PRIMARY KEY,
      userId VARCHAR(255) NOT NULL,
      type VARCHAR(255) NOT NULL,
      provider VARCHAR(255) NOT NULL,
      providerAccountId VARCHAR(255) NOT NULL,
      refresh_token TEXT,
      access_token TEXT,
      expires_at INT,
      token_type VARCHAR(255),
      scope VARCHAR(255),
      id_token TEXT,
      session_state VARCHAR(255),
      UNIQUE KEY unique_provider_account (provider, providerAccountId),
      INDEX idx_accounts_user (userId)
    )
  `,
  
  sessions: `
    CREATE TABLE IF NOT EXISTS sessions (
      id VARCHAR(255) PRIMARY KEY,
      sessionToken VARCHAR(255) UNIQUE NOT NULL,
      userId VARCHAR(255) NOT NULL,
      expires DATETIME NOT NULL,
      INDEX idx_sessions_user (userId),
      INDEX idx_sessions_token (sessionToken)
    )
  `,
  
  verification_tokens: `
    CREATE TABLE IF NOT EXISTS verification_tokens (
      identifier VARCHAR(255) NOT NULL,
      token VARCHAR(255) UNIQUE NOT NULL,
      expires DATETIME NOT NULL,
      PRIMARY KEY (identifier, token)
    )
  `
};

async function createDatabaseConnection() {
  const databaseUrl = process.env.DATABASE_URL;
  
  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is not set. Check .env file.');
  }

  console.log('🔄 Creating database connection...');
  const connection = await mysql.createConnection(databaseUrl);
  
  // Test connection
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

async function setupDatabase() {
  let connection;
  
  try {
    console.log('🚀 Database Setup Script');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Load environment variables
    loadEnvFile();
    
    console.log('\n🔄 Connecting to database...');
    connection = await createDatabaseConnection();
    
    console.log('\n🔄 Creating database tables...');
    
    // Create tables in dependency order
    const tableOrder = [
      'themes',
      'schools', 
      'programs',
      'events',
      'gallery',
      'users',
      'accounts',
      'sessions',
      'verification_tokens'
    ];
    
    for (const tableName of tableOrder) {
      const schema = SCHEMAS[tableName];
      if (!schema) {
        console.warn(`⚠️  No schema found for table: ${tableName}`);
        continue;
      }
      
      try {
        await connection.execute(schema);
        console.log(`✓ Created/verified table: ${tableName}`);
      } catch (error) {
        console.error(`✗ Failed to create table ${tableName}:`, error);
        throw error;
      }
    }
    
    console.log('\n🔄 Inserting default themes...');
    
    // Insert default themes
    const defaultThemes = [
      ['theme1', 'Classic Blue', 'Traditional blue theme', 'nursery'],
      ['theme2', 'Nature Green', 'Fresh green theme', 'nursery'],
      ['theme3', 'Warm Orange', 'Energetic orange theme', 'primary'],
      ['theme4', 'Professional Purple', 'Modern purple theme', 'primary'],
      ['theme5', 'Academic Red', 'Classic red theme', 'secondary']
    ];
    
    for (const [id, name, description, category] of defaultThemes) {
      try {
        await connection.execute(
          'INSERT IGNORE INTO themes (id, name, description, category) VALUES (?, ?, ?, ?)',
          [id, name, description, category]
        );
        console.log(`✓ Added theme: ${name}`);
      } catch (error) {
        console.log(`⊘ Theme already exists: ${name}`);
      }
    }
    
    console.log('\n✅ Database setup completed successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n📋 Next Steps:');
    console.log('1. Run: node scripts/test-super-admin.js');
    console.log('2. Start server: npm run dev');
    console.log('3. Login at: http://localhost:3000/admin/login');
    
  } catch (error) {
    console.error('\n❌ Database setup failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Run setup if called directly
if (require.main === module) {
  setupDatabase();
}

module.exports = { setupDatabase };