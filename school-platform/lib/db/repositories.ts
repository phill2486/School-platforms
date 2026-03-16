/**
 * Database Repositories
 * 
 * Data access layer providing type-safe queries for all tables.
 * Each repository handles CRUD operations for its entity.
 * 
 * Repositories:
 * - SchoolRepository: Schools data
 * - ProgramRepository: Programs/Departments
 * - EventRepository: Events/News
 * - GalleryRepository: Gallery images
 * - PageRepository: Dynamic pages
 * - ContactRepository: Contact submissions
 * - AdminRepository: Admin users
 */

import { query, queryOne, insert, update, deleteQuery } from "./connection";
import {
  School,
  CreateSchool,
  UpdateSchool,
  Program,
  CreateProgram,
  UpdateProgram,
  Event,
  CreateEvent,
  UpdateEvent,
  Gallery,
  CreateGallery,
  UpdateGallery,
  Page,
  CreatePage,
  UpdatePage,
  Contact,
  CreateContact,
  UpdateContact,
  User,
  CreateUser,
  CreateUserWithHash,
  UpdateUser,
  Admin,
  CreateAdmin,
  UpdateAdmin,
} from "./validation";

// ============================================================================
// SCHOOL REPOSITORY
// ============================================================================

export const SchoolRepository = {
  /**
   * Get all schools
   */
  async getAll(): Promise<School[]> {
    return query<School>(
      "SELECT * FROM schools ORDER BY name ASC"
    );
  },

  /**
   * Get schools by type (nursery, primary, secondary)
   */
  async getByType(type: "nursery" | "primary" | "secondary"): Promise<School[]> {
    return query<School>(
      "SELECT * FROM schools WHERE type = ? ORDER BY name ASC",
      [type]
    );
  },

  /**
   * Get school by ID
   */
  async getById(id: string): Promise<School | null> {
    return queryOne<School>(
      "SELECT * FROM schools WHERE id = ?",
      [id]
    );
  },

  /**
   * Get schools by city
   */
  async getByCity(city: string): Promise<School[]> {
    return query<School>(
      "SELECT * FROM schools WHERE city = ? ORDER BY name ASC",
      [city]
    );
  },

  /**
   * Get schools by theme
   */
  async getByTheme(themeId: string): Promise<School[]> {
    return query<School>(
      "SELECT * FROM schools WHERE theme_id = ? ORDER BY name ASC",
      [themeId]
    );
  },

  /**
   * Create new school
   */
  async create(data: CreateSchool): Promise<string> {
    const sql = `
      INSERT INTO schools (
        id, name, type, city, theme_id, tagline, about,
        primary_color, secondary_color, logo, hero_image,
        email, phone, address
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    await insert(sql, [
      data.id,
      data.name,
      data.type,
      data.city,
      data.theme_id,
      data.tagline,
      data.about,
      data.primary_color,
      data.secondary_color,
      data.logo,
      data.hero_image,
      data.email,
      data.phone,
      data.address,
    ]);
    return data.id;
  },

  /**
   * Update school
   */
  async update(id: string, data: UpdateSchool): Promise<number> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) return 0;

    values.push(id);
    const sql = `UPDATE schools SET ${fields.join(", ")} WHERE id = ?`;
    return update(sql, values);
  },

  /**
   * Delete school
   */
  async delete(id: string): Promise<number> {
    return deleteQuery("DELETE FROM schools WHERE id = ?", [id]);
  },
};

// ============================================================================
// PROGRAM REPOSITORY
// ============================================================================

export const ProgramRepository = {
  /**
   * Get all programs for a school
   */
  async getBySchoolId(schoolId: string): Promise<Program[]> {
    return query<Program>(
      "SELECT * FROM programs WHERE school_id = ? ORDER BY id ASC",
      [schoolId]
    );
  },

  /**
   * Get program by ID
   */
  async getById(id: string): Promise<Program | null> {
    return queryOne<Program>(
      "SELECT * FROM programs WHERE id = ?",
      [id]
    );
  },

  /**
   * Create program
   */
  async create(data: CreateProgram): Promise<string> {
    const id = `prog_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const sql = `
      INSERT INTO programs (id, school_id, title, description, curriculum, \`order\`)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    await insert(sql, [
      id,
      data.school_id,
      data.title,
      data.description,
      data.curriculum || null,
      data.order,
    ]);
    return id;
  },

  /**
   * Update program
   */
  async update(id: string, data: UpdateProgram): Promise<number> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) return 0;

    values.push(id);
    const sql = `UPDATE programs SET ${fields.join(", ")} WHERE id = ?`;
    return update(sql, values);
  },

  /**
   * Delete program
   */
  async delete(id: string): Promise<number> {
    return deleteQuery("DELETE FROM programs WHERE id = ?", [id]);
  },
};

// ============================================================================
// EVENT REPOSITORY
// ============================================================================

export const EventRepository = {
  /**
   * Get all events for a school
   */
  async getBySchoolId(schoolId: string): Promise<Event[]> {
    return query<Event>(
      "SELECT * FROM events WHERE school_id = ? ORDER BY id ASC",
      [schoolId]
    );
  },

  /**
   * Get event by ID
   */
  async getById(id: string): Promise<Event | null> {
    return queryOne<Event>(
      "SELECT * FROM events WHERE id = ?",
      [id]
    );
  },

  /**
   * Create event
   */
  async create(data: CreateEvent): Promise<string> {
    const id = `evt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const sql = `
      INSERT INTO events (id, school_id, title, description, \`date\`, image, \`order\`)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    await insert(sql, [
      id,
      data.school_id,
      data.title,
      data.description,
      data.date,
      data.image || null,
      data.order,
    ]);
    return id;
  },

  /**
   * Update event
   */
  async update(id: string, data: UpdateEvent): Promise<number> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) return 0;

    values.push(id);
    const sql = `UPDATE events SET ${fields.join(", ")} WHERE id = ?`;
    return update(sql, values);
  },

  /**
   * Delete event
   */
  async delete(id: string): Promise<number> {
    return deleteQuery("DELETE FROM events WHERE id = ?", [id]);
  },
};

// ============================================================================
// GALLERY REPOSITORY
// ============================================================================

export const GalleryRepository = {
    /**
     * Get signed Cloudinary URL for a gallery image
     */
    getSignedUrl(publicId: string) {
      const { getSignedUrl } = require('./cloudinary');
      return getSignedUrl(publicId);
    },

    /**
     * Delete file from Cloudinary
     */
    async deleteCloudinaryFile(publicId: string) {
      const { deleteCloudinaryFile } = require('./cloudinary');
      return await deleteCloudinaryFile(publicId);
    },
  /**
   * Get gallery for a school
   */
  async getBySchoolId(schoolId: string): Promise<Gallery | null> {
    return queryOne<Gallery>(
      "SELECT * FROM gallery WHERE school_id = ? LIMIT 1",
      [schoolId]
    );
  },

  /**
   * Get gallery by ID
   */
  async getById(id: string): Promise<Gallery | null> {
    return queryOne<Gallery>(
      "SELECT * FROM gallery WHERE id = ?",
      [id]
    );
  },

  /**
   * Create gallery
   */
  async create(data: CreateGallery): Promise<string> {
    const id = `gal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const sql = `
      INSERT INTO gallery (id, school_id, title, images, captions, \`order\`)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    await insert(sql, [
      id,
      data.school_id,
      data.title,
      JSON.stringify(data.images),
      JSON.stringify(data.captions),
      data.order,
    ]);
    return id;
  },

  /**
   * Update gallery
   */
  async update(id: string, data: UpdateGallery): Promise<number> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
        if (key === "images" || key === "captions") {
          fields.push(`${key} = ?`);
          values.push(JSON.stringify(value));
        } else {
          fields.push(`${key} = ?`);
          values.push(value);
        }
      }
    });

    if (fields.length === 0) return 0;

    values.push(id);
    const sql = `UPDATE gallery SET ${fields.join(", ")} WHERE id = ?`;
    return update(sql, values);
  },

  /**
   * Delete gallery
   */
  async delete(id: string): Promise<number> {
    return deleteQuery("DELETE FROM gallery WHERE id = ?", [id]);
  },
};

// ============================================================================
// PAGE REPOSITORY
// ============================================================================

export const PageRepository = {
  /**
   * Get page by school and slug
   */
  async getBySchoolAndSlug(schoolId: string, slug: string): Promise<Page | null> {
    return queryOne<Page>(
      "SELECT * FROM pages WHERE school_id = ? AND slug = ?",
      [schoolId, slug]
    );
  },

  /**
   * Get all pages for a school
   */
  async getBySchoolId(schoolId: string): Promise<Page[]> {
    return query<Page>(
      "SELECT * FROM pages WHERE school_id = ? ORDER BY slug ASC",
      [schoolId]
    );
  },

  /**
   * Create page
   */
  async create(data: CreatePage): Promise<string> {
    const id = `page_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const sql = `
      INSERT INTO pages (id, school_id, slug, title, content, meta_description)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    await insert(sql, [
      id,
      data.school_id,
      data.slug,
      data.title,
      data.content,
      data.meta_description || null,
    ]);
    return id;
  },

  /**
   * Update page
   */
  async update(id: string, data: UpdatePage): Promise<number> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) return 0;

    values.push(id);
    const sql = `UPDATE pages SET ${fields.join(", ")} WHERE id = ?`;
    return update(sql, values);
  },

  /**
   * Delete page
   */
  async delete(id: string): Promise<number> {
    return deleteQuery("DELETE FROM pages WHERE id = ?", [id]);
  },
};

// ============================================================================
// CONTACT REPOSITORY
// ============================================================================

export const ContactRepository = {
  /**
   * Get all contacts for a school
   */
  async getBySchoolId(schoolId: string): Promise<Contact[]> {
    return query<Contact>(
      "SELECT * FROM contacts WHERE school_id = ? ORDER BY created_at DESC",
      [schoolId]
    );
  },

  /**
   * Get contact by ID
   */
  async getById(id: string): Promise<Contact | null> {
    return queryOne<Contact>(
      "SELECT * FROM contacts WHERE id = ?",
      [id]
    );
  },

  /**
   * Create contact
   */
  async create(data: CreateContact): Promise<string> {
    const id = `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const sql = `
      INSERT INTO contacts (id, school_id, name, email, phone, message, status)
      VALUES (?, ?, ?, ?, ?, ?, 'new')
    `;
    await insert(sql, [
      id,
      data.school_id,
      data.name,
      data.email,
      data.phone || null,
      data.message,
    ]);
    return id;
  },

  /**
   * Update contact
   */
  async update(id: string, data: UpdateContact): Promise<number> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) return 0;

    values.push(id);
    const sql = `UPDATE contacts SET ${fields.join(", ")} WHERE id = ?`;
    return update(sql, values);
  },

  /**
   * Delete contact
   */
  async delete(id: string): Promise<number> {
    return deleteQuery("DELETE FROM contacts WHERE id = ?", [id]);
  },
};

// ============================================================================
// USER REPOSITORY
// ============================================================================

export const UserRepository = {
  /**
   * Get all users (with pagination and filtering)
   */
  async getAll(page: number = 1, pageSize: number = 20, role?: string): Promise<User[]> {
    const offset = (page - 1) * pageSize;
    let sql = "SELECT * FROM users WHERE is_active = TRUE";
    const params: any[] = [];
    
    if (role) {
      sql += " AND role = ?";
      params.push(role);
    }
    
    sql += " ORDER BY name ASC LIMIT ? OFFSET ?";
    params.push(pageSize, offset);
    
    return query<User>(sql, params);
  },

  /**
   * Get all users for a school (with pagination and filtering)
   */
  async getBySchoolId(schoolId: string, page: number = 1, pageSize: number = 20, role?: string): Promise<User[]> {
    const offset = (page - 1) * pageSize;
    let sql = "SELECT * FROM users WHERE school_id = ? AND is_active = TRUE";
    const params: any[] = [schoolId];
    
    if (role) {
      sql += " AND role = ?";
      params.push(role);
    }
    
    sql += " ORDER BY name ASC LIMIT ? OFFSET ?";
    params.push(pageSize, offset);
    
    return query<User>(sql, params);
  },

  /**
   * Get user by ID
   */
  async getById(id: string): Promise<User | null> {
    return queryOne<User>(
      "SELECT * FROM users WHERE id = ?",
      [id]
    );
  },

  /**
   * Get user by email (for authentication)
   */
  async getByEmail(email: string, schoolId: string): Promise<User | null> {
    return queryOne<User>(
      "SELECT * FROM users WHERE email = ? AND school_id = ? AND is_active = TRUE",
      [email, schoolId]
    );
  },

  /**
   * Get all users by email (across all schools, for super_admin lookup)
   */
  async getAllByEmail(email: string): Promise<User[]> {
    return query<User>(
      "SELECT * FROM users WHERE email = ? AND is_active = TRUE",
      [email]
    );
  },

  /**
   * Create user
   */
  async create(data: CreateUserWithHash): Promise<string> {
    const id = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const sql = `
      INSERT INTO users (id, school_id, email, password_hash, role, name, is_active)
      VALUES (?, ?, ?, ?, ?, ?, TRUE)
    `;
    await insert(sql, [
      id,
      data.school_id,
      data.email,
      data.password_hash,
      data.role,
      data.name,
    ]);
    return id;
  },

  /**
   * Update user
   */
  async update(id: string, data: UpdateUser): Promise<number> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) return 0;

    values.push(id);
    const sql = `UPDATE users SET ${fields.join(", ")} WHERE id = ?`;
    return update(sql, values);
  },

  /**
   * Update user password
   */
  async updatePassword(id: string, passwordHash: string): Promise<number> {
    return update(
      "UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
      [passwordHash, id]
    );
  },

  /**
   * Deactivate user (soft delete)
   */
  async deactivate(id: string): Promise<number> {
    return update(
      "UPDATE users SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
      [id]
    );
  },

  /**
   * Activate user
   */
  async activate(id: string): Promise<number> {
    return update(
      "UPDATE users SET is_active = TRUE, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
      [id]
    );
  },

  /**
   * Delete user (hard delete)
   */
  async delete(id: string): Promise<number> {
    return deleteQuery("DELETE FROM users WHERE id = ?", [id]);
  },

  /**
   * Get all super admins
   */
  async getSuperAdmins(): Promise<User[]> {
    return query<User>(
      "SELECT * FROM users WHERE role = 'super_admin' AND is_active = TRUE ORDER BY name ASC"
    );
  },

  /**
   * Check if email exists for a school (for unique constraint validation)
   */
  async emailExistsForSchool(email: string, schoolId: string): Promise<boolean> {
    const result = await queryOne<{ count: number }>(
      "SELECT COUNT(*) as count FROM users WHERE email = ? AND school_id = ?",
      [email, schoolId]
    );
    return result ? result.count > 0 : false;
  },
};

// ============================================================================
// ADMIN REPOSITORY (Legacy - kept for backward compatibility)
// ============================================================================

export const AdminRepository = {
  /**
   * Get all admins for a school
   */
  async getBySchoolId(schoolId: string): Promise<Admin[]> {
    return query<Admin>(
      "SELECT * FROM admins WHERE school_id = ? ORDER BY name ASC",
      [schoolId]
    );
  },

  /**
   * Get admin by ID
   */
  async getById(id: string): Promise<Admin | null> {
    return queryOne<Admin>(
      "SELECT * FROM admins WHERE id = ?",
      [id]
    );
  },

  /**
   * Get admin by email
   */
  async getByEmail(email: string): Promise<Admin | null> {
    return queryOne<Admin>(
      "SELECT * FROM admins WHERE email = ?",
      [email]
    );
  },

  /**
   * Create admin
   */
  async create(data: CreateAdmin & { password_hash: string }): Promise<string> {
    const id = `admin_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const sql = `
      INSERT INTO admins (id, school_id, name, email, password_hash, role, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    await insert(sql, [
      id,
      data.school_id,
      data.name,
      data.email,
      data.password_hash,
      data.role,
      true,
    ]);
    return id;
  },

  /**
   * Update admin
   */
  async update(id: string, data: UpdateAdmin): Promise<number> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) return 0;

    values.push(id);
    const sql = `UPDATE admins SET ${fields.join(", ")} WHERE id = ?`;
    return update(sql, values);
  },

  /**
   * Delete admin
   */
  async delete(id: string): Promise<number> {
    return deleteQuery("DELETE FROM admins WHERE id = ?", [id]);
  },
};
