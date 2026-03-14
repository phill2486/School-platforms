/**
 * Database Schema Definition
 * 
 * This file defines the complete database schema for the multi-school platform.
 * It replaces the static schools.ts data with dynamic database tables.
 * 
 * Tables:
 * - schools: Core school information
 * - programs: Programs/Departments/Courses
 * - events: Events/News/Activities
 * - gallery: Gallery images
 * - pages: Dynamic page content
 * - contacts: Contact form submissions
 * - admins: School administrators
 */

// ============================================================================
// SCHOOLS TABLE
// ============================================================================
// Core school information - replaces static schools.ts data

export interface SchoolRecord {
  id: string;                    // Unique identifier (e.g., "nursery1", "primary5")
  name: string;                  // School name
  type: "nursery" | "primary" | "secondary";
  city: string;                  // Location in Uganda
  theme_id: string;              // Reference to theme (theme1-theme5)
  tagline: string;               // School motto/tagline
  about: string;                 // School description
  primary_color: string;         // Hex color for branding
  secondary_color: string;       // Hex color for accents
  logo: string;                  // Path to logo image
  hero_image: string;            // Path to hero section image
  email: string;                 // School email
  phone: string;                 // School phone
  address: string;               // School address
  created_at: Date;
  updated_at: Date;
}

// ============================================================================
// PROGRAMS TABLE
// ============================================================================
// Programs/Departments/Courses for each school

export interface ProgramRecord {
  id: string;
  school_id: string;             // Foreign key to schools
  title: string;                 // Program name
  description: string;           // Program description
  curriculum?: string;           // Optional curriculum details
  order: number;                 // Display order (1, 2, 3)
  created_at: Date;
  updated_at: Date;
}

// ============================================================================
// EVENTS TABLE
// ============================================================================
// Events/News/Activities for each school

export interface EventRecord {
  id: string;
  school_id: string;             // Foreign key to schools
  title: string;                 // Event title
  description: string;           // Event description
  date: string;                  // Event date (YYYY-MM-DD)
  image?: string;                // Optional event image
  order: number;                 // Display order (1, 2, 3)
  created_at: Date;
  updated_at: Date;
}

// ============================================================================
// GALLERY TABLE
// ============================================================================
// Gallery images for each school

export interface GalleryRecord {
  id: string;
  school_id: string;             // Foreign key to schools
  title: string;                 // Gallery title/name
  images: string[];              // Array of image URLs
  captions: string[];            // Array of captions (parallel to images)
  order: number;                 // Display order
  created_at: Date;
  updated_at: Date;
}

// ============================================================================
// PAGES TABLE
// ============================================================================
// Dynamic page content (About, Admissions, etc.)

export interface PageRecord {
  id: string;
  school_id: string;             // Foreign key to schools
  slug: string;                  // Page slug (about, admissions, news, etc.)
  title: string;                 // Page title
  content: string;               // Page content (HTML or markdown)
  meta_description?: string;     // SEO meta description
  created_at: Date;
  updated_at: Date;
}

// ============================================================================
// CONTACTS TABLE
// ============================================================================
// Contact form submissions

export interface ContactRecord {
  id: string;
  school_id: string;             // Foreign key to schools
  name: string;                  // Visitor name
  email: string;                 // Visitor email
  phone?: string;                // Visitor phone
  message: string;               // Contact message
  status: "new" | "read" | "replied";
  created_at: Date;
  updated_at: Date;
}

// ============================================================================
// USERS TABLE
// ============================================================================
// Admin users with role-based access control

export interface UserRecord {
  id: string;
  school_id: string;             // Foreign key to schools
  email: string;                 // User email (unique per school)
  password_hash: string;         // Hashed password (bcrypt)
  role: "super_admin" | "school_admin" | "editor";
  name: string;                  // User full name
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

// ============================================================================
// NEXTAUTH.JS SESSION TABLES
// ============================================================================
// NextAuth.js database adapter tables for session management

export interface AccountRecord {
  id: string;
  userId: string;                // Foreign key to users
  type: string;                  // OAuth account type
  provider: string;              // OAuth provider name
  providerAccountId: string;     // Provider's account ID
  refresh_token?: string;        // OAuth refresh token
  access_token?: string;         // OAuth access token
  expires_at?: number;           // Token expiration timestamp
  token_type?: string;           // Token type (Bearer, etc.)
  scope?: string;                // OAuth scope
  id_token?: string;             // OpenID Connect ID token
  session_state?: string;        // OAuth session state
}

export interface SessionRecord {
  id: string;
  sessionToken: string;          // Unique session token
  userId: string;                // Foreign key to users
  expires: Date;                 // Session expiration timestamp
}

export interface VerificationTokenRecord {
  identifier: string;            // User identifier (email)
  token: string;                 // Verification token
  expires: Date;                 // Token expiration timestamp
}

// ============================================================================
// ADMINS TABLE (Legacy - kept for backward compatibility)
// ============================================================================
// School administrators

export interface AdminRecord {
  id: string;
  school_id: string;             // Foreign key to schools
  name: string;                  // Admin name
  email: string;                 // Admin email (unique per school)
  password_hash: string;         // Hashed password
  role: "admin" | "editor" | "viewer";
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

// ============================================================================
// THEMES TABLE (Reference)
// ============================================================================
// Theme metadata (for reference, not required in DB)

export interface ThemeRecord {
  id: string;                    // theme1, theme2, theme3, theme4, theme5
  name: string;                  // Theme display name
  type: "nursery" | "primary" | "secondary";
  description: string;
  created_at: Date;
}

// ============================================================================
// SQL Schema Definitions
// ============================================================================

export const SQL_SCHEMA = {
  schools: `
    CREATE TABLE IF NOT EXISTS schools (
      id VARCHAR(50) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      type ENUM('nursery', 'primary', 'secondary') NOT NULL,
      city VARCHAR(100) NOT NULL,
      theme_id VARCHAR(50) NOT NULL,
      tagline VARCHAR(255) NOT NULL,
      about TEXT NOT NULL,
      primary_color VARCHAR(7) NOT NULL,
      secondary_color VARCHAR(7) NOT NULL,
      logo VARCHAR(255) NOT NULL,
      hero_image VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(20) NOT NULL,
      address TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_type (type),
      INDEX idx_city (city),
      INDEX idx_theme_id (theme_id)
    );
  `,

  users: `
    CREATE TABLE IF NOT EXISTS users (
      id VARCHAR(50) PRIMARY KEY,
      school_id VARCHAR(50) NOT NULL,
      email VARCHAR(255) NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('super_admin', 'school_admin', 'editor') NOT NULL,
      name VARCHAR(255) NOT NULL,
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
      UNIQUE KEY unique_school_email (school_id, email),
      INDEX idx_email (email),
      INDEX idx_school_id (school_id),
      INDEX idx_role (role)
    );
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
      INDEX idx_userId (userId),
      UNIQUE KEY unique_provider_account (provider, providerAccountId)
    );
  `,

  sessions: `
    CREATE TABLE IF NOT EXISTS sessions (
      id VARCHAR(255) PRIMARY KEY,
      sessionToken VARCHAR(255) UNIQUE NOT NULL,
      userId VARCHAR(255) NOT NULL,
      expires DATETIME NOT NULL,
      INDEX idx_sessionToken (sessionToken),
      INDEX idx_userId (userId)
    );
  `,

  verification_tokens: `
    CREATE TABLE IF NOT EXISTS verification_tokens (
      identifier VARCHAR(255) NOT NULL,
      token VARCHAR(255) UNIQUE NOT NULL,
      expires DATETIME NOT NULL,
      PRIMARY KEY (identifier, token),
      INDEX idx_token (token)
    );
  `,

  programs: `
    CREATE TABLE IF NOT EXISTS programs (
      id VARCHAR(50) PRIMARY KEY,
      school_id VARCHAR(50) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      curriculum TEXT,
      \`order\` INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
      INDEX idx_school_id (school_id),
      INDEX idx_order (\`order\`)
    );
  `,

  events: `
    CREATE TABLE IF NOT EXISTS events (
      id VARCHAR(50) PRIMARY KEY,
      school_id VARCHAR(50) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      \`date\` DATE NOT NULL,
      image VARCHAR(255),
      \`order\` INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
      INDEX idx_school_id (school_id),
      INDEX idx_date (\`date\`),
      INDEX idx_order (\`order\`)
    );
  `,

  gallery: `
    CREATE TABLE IF NOT EXISTS gallery (
      id VARCHAR(50) PRIMARY KEY,
      school_id VARCHAR(50) NOT NULL,
      title VARCHAR(255) NOT NULL,
      images JSON NOT NULL,
      captions JSON NOT NULL,
      \`order\` INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
      INDEX idx_school_id (school_id),
      INDEX idx_order (\`order\`)
    );
  `,

  pages: `
    CREATE TABLE IF NOT EXISTS pages (
      id VARCHAR(50) PRIMARY KEY,
      school_id VARCHAR(50) NOT NULL,
      slug VARCHAR(100) NOT NULL,
      title VARCHAR(255) NOT NULL,
      content LONGTEXT NOT NULL,
      meta_description VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
      UNIQUE KEY unique_school_slug (school_id, slug),
      INDEX idx_school_id (school_id),
      INDEX idx_slug (slug)
    );
  `,

  contacts: `
    CREATE TABLE IF NOT EXISTS contacts (
      id VARCHAR(50) PRIMARY KEY,
      school_id VARCHAR(50) NOT NULL,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(20),
      message TEXT NOT NULL,
      status ENUM('new', 'read', 'replied') DEFAULT 'new',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
      INDEX idx_school_id (school_id),
      INDEX idx_status (status),
      INDEX idx_created_at (created_at)
    );
  `,

  admins: `
    CREATE TABLE IF NOT EXISTS admins (
      id VARCHAR(50) PRIMARY KEY,
      school_id VARCHAR(50) NOT NULL,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('admin', 'editor', 'viewer') DEFAULT 'editor',
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
      UNIQUE KEY unique_school_email (school_id, email),
      INDEX idx_school_id (school_id),
      INDEX idx_email (email)
    );
  `,

  themes: `
    CREATE TABLE IF NOT EXISTS themes (
      id VARCHAR(50) PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      type ENUM('nursery', 'primary', 'secondary') NOT NULL,
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `,
};
