/**
 * Zod Validation Schemas
 * 
 * Runtime validation for all database tables and API requests.
 * Ensures type safety and data integrity across the application.
 */

import { z } from "zod";

// ============================================================================
// SCHOOLS VALIDATION
// ============================================================================

export const SchoolTypeSchema = z.enum(["nursery", "primary", "secondary"]);

export const SchoolSchema = z.object({
  id: z.string().min(1).max(50),
  name: z.string().min(1).max(255),
  type: SchoolTypeSchema,
  city: z.string().min(1).max(100),
  theme_id: z.string().min(1).max(50),
  tagline: z.string().min(1).max(255),
  about: z.string().min(1),
  primary_color: z.string().regex(/^#[0-9A-F]{6}$/i, "Invalid hex color"),
  secondary_color: z.string().regex(/^#[0-9A-F]{6}$/i, "Invalid hex color"),
  logo: z.string().url("Invalid logo URL"),
  hero_image: z.string().url("Invalid hero image URL"),
  email: z.string().email(),
  phone: z.string().min(1).max(20),
  address: z.string().min(1),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export const CreateSchoolSchema = SchoolSchema.omit({
  created_at: true,
  updated_at: true,
});

export const UpdateSchoolSchema = CreateSchoolSchema.partial();

export type School = z.infer<typeof SchoolSchema>;
export type CreateSchool = z.infer<typeof CreateSchoolSchema>;
export type UpdateSchool = z.infer<typeof UpdateSchoolSchema>;

// ============================================================================
// PROGRAMS VALIDATION
// ============================================================================

export const ProgramSchema = z.object({
  id: z.string().min(1).max(50),
  school_id: z.string().min(1).max(50),
  title: z.string().min(1).max(255),
  description: z.string().min(1),
  curriculum: z.string().optional(),
  order: z.number().int().min(0),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export const CreateProgramSchema = ProgramSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export const UpdateProgramSchema = CreateProgramSchema.partial();

export type Program = z.infer<typeof ProgramSchema>;
export type CreateProgram = z.infer<typeof CreateProgramSchema>;
export type UpdateProgram = z.infer<typeof UpdateProgramSchema>;

// ============================================================================
// EVENTS VALIDATION
// ============================================================================

export const EventSchema = z.object({
  id: z.string().min(1).max(50),
  school_id: z.string().min(1).max(50),
  title: z.string().min(1).max(255),
  description: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),
  image: z.string().url().optional(),
  order: z.number().int().min(0),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export const CreateEventSchema = EventSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export const UpdateEventSchema = CreateEventSchema.partial();

export type Event = z.infer<typeof EventSchema>;
export type CreateEvent = z.infer<typeof CreateEventSchema>;
export type UpdateEvent = z.infer<typeof UpdateEventSchema>;

// ============================================================================
// GALLERY VALIDATION
// ============================================================================

export const GallerySchema = z.object({
  id: z.string().min(1).max(50),
  school_id: z.string().min(1).max(50),
  title: z.string().min(1).max(255),
  images: z.array(z.string().url()),
  captions: z.array(z.string()),
  order: z.number().int().min(0),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export const CreateGallerySchema = GallerySchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export const UpdateGallerySchema = CreateGallerySchema.partial();

export type Gallery = z.infer<typeof GallerySchema>;
export type CreateGallery = z.infer<typeof CreateGallerySchema>;
export type UpdateGallery = z.infer<typeof UpdateGallerySchema>;

// ============================================================================
// PAGES VALIDATION
// ============================================================================

export const PageSchema = z.object({
  id: z.string().min(1).max(50),
  school_id: z.string().min(1).max(50),
  slug: z.string().min(1).max(100),
  title: z.string().min(1).max(255),
  content: z.string().min(1),
  meta_description: z.string().max(255).optional(),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export const CreatePageSchema = PageSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export const UpdatePageSchema = CreatePageSchema.partial();

export type Page = z.infer<typeof PageSchema>;
export type CreatePage = z.infer<typeof CreatePageSchema>;
export type UpdatePage = z.infer<typeof UpdatePageSchema>;

// ============================================================================
// CONTACTS VALIDATION
// ============================================================================

export const ContactStatusSchema = z.enum(["new", "read", "replied"]);

export const ContactSchema = z.object({
  id: z.string().min(1).max(50),
  school_id: z.string().min(1).max(50),
  name: z.string().min(1).max(255),
  email: z.string().email(),
  phone: z.string().max(20).optional(),
  message: z.string().min(1),
  status: ContactStatusSchema,
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export const CreateContactSchema = ContactSchema.omit({
  id: true,
  status: true,
  created_at: true,
  updated_at: true,
});

export const UpdateContactSchema = ContactSchema.omit({
  id: true,
  school_id: true,
  created_at: true,
  updated_at: true,
}).partial();

export type Contact = z.infer<typeof ContactSchema>;
export type CreateContact = z.infer<typeof CreateContactSchema>;
export type UpdateContact = z.infer<typeof UpdateContactSchema>;

// ============================================================================
// USERS VALIDATION
// ============================================================================

export const UserRoleSchema = z.enum(["super_admin", "school_admin", "editor"]);

export const UserSchema = z.object({
  id: z.string().min(1).max(50),
  school_id: z.string().min(1).max(50),
  email: z.string().email(),
  password_hash: z.string().min(1),
  role: UserRoleSchema,
  name: z.string().min(1).max(255),
  is_active: z.boolean(),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export const CreateUserSchema = UserSchema.omit({
  id: true,
  password_hash: true,
  created_at: true,
  updated_at: true,
}).extend({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

// Schema for creating user with pre-hashed password (for repository use)
export const CreateUserWithHashSchema = UserSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export const UpdateUserSchema = UserSchema.omit({
  id: true,
  school_id: true,
  password_hash: true,
  created_at: true,
  updated_at: true,
}).partial();

export type User = z.infer<typeof UserSchema>;
export type CreateUser = z.infer<typeof CreateUserSchema>;
export type CreateUserWithHash = z.infer<typeof CreateUserWithHashSchema>;
export type UpdateUser = z.infer<typeof UpdateUserSchema>;

// ============================================================================
// ADMINS VALIDATION (Legacy - kept for backward compatibility)
// ============================================================================

export const AdminRoleSchema = z.enum(["admin", "editor", "viewer"]);

export const AdminSchema = z.object({
  id: z.string().min(1).max(50),
  school_id: z.string().min(1).max(50),
  name: z.string().min(1).max(255),
  email: z.string().email(),
  password_hash: z.string().min(1),
  role: AdminRoleSchema,
  is_active: z.boolean(),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export const CreateAdminSchema = AdminSchema.omit({
  id: true,
  password_hash: true,
  created_at: true,
  updated_at: true,
}).extend({
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const UpdateAdminSchema = AdminSchema.omit({
  id: true,
  school_id: true,
  password_hash: true,
  created_at: true,
  updated_at: true,
}).partial();

export type Admin = z.infer<typeof AdminSchema>;
export type CreateAdmin = z.infer<typeof CreateAdminSchema>;
export type UpdateAdmin = z.infer<typeof UpdateAdminSchema>;

// ============================================================================
// THEMES VALIDATION
// ============================================================================

export const ThemeSchema = z.object({
  id: z.string().regex(/^theme[1-5]$/, "Theme ID must be theme1-theme5"),
  name: z.string().min(1).max(100),
  type: SchoolTypeSchema,
  description: z.string().optional(),
  created_at: z.date().optional(),
});

export type Theme = z.infer<typeof ThemeSchema>;
