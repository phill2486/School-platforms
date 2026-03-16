/**
 * School Data Fetching Utility
 * 
 * Database-Only Integration
 * 
 * Provides unified data fetching from database.
 * Database is the single source of truth.
 * All errors are properly logged and thrown.
 */

import { SchoolRepository, ProgramRepository, EventRepository, GalleryRepository } from "./repositories";
import type { School as DBSchool, Program, Event, Gallery } from "./validation";

/**
 * Get school by ID from database only
 */
export async function getSchoolData(schoolId: string): Promise<DBSchool | null> {
  try {
    const dbSchool = await SchoolRepository.getById(schoolId);
    return dbSchool;
  } catch (error) {
    console.error(`Database error fetching school ${schoolId}:`, error);
    throw error;
  }
}

/**
 * Get programs for a school from database only
 */
export async function getProgramsData(schoolId: string): Promise<Program[]> {
  try {
    const dbPrograms = await ProgramRepository.getBySchoolId(schoolId);
    return dbPrograms || [];
  } catch (error) {
    console.error(`Database error fetching programs for school ${schoolId}:`, error);
    throw error;
  }
}

/**
 * Get events for a school from database only
 */
export async function getEventsData(schoolId: string): Promise<Event[]> {
  try {
    const dbEvents = await EventRepository.getBySchoolId(schoolId);
    return dbEvents || [];
  } catch (error) {
    console.error(`Database error fetching events for school ${schoolId}:`, error);
    throw error;
  }
}

/**
 * Get gallery for a school from database only
 */
export async function getGalleryData(schoolId: string): Promise<Gallery | null> {
  try {
    const dbGallery = await GalleryRepository.getBySchoolId(schoolId);
    return dbGallery;
  } catch (error) {
    console.error(`Database error fetching gallery for school ${schoolId}:`, error);
    throw error;
  }
}

/**
 * Get all schools from database only
 */
export async function getAllSchoolsData(): Promise<DBSchool[]> {
  try {
    const dbSchools = await SchoolRepository.getAll();
    return dbSchools || [];
  } catch (error) {
    console.error("Database error fetching all schools:", error);
    throw error;
  }
}

/**
 * Get schools by type from database only
 */
export async function getSchoolsByTypeData(
  type: "nursery" | "primary" | "secondary"
): Promise<DBSchool[]> {
  try {
    const dbSchools = await SchoolRepository.getByType(type);
    return dbSchools || [];
  } catch (error) {
    console.error(`Database error fetching ${type} schools:`, error);
    throw error;
  }
}

/**
 * Normalize school data to ensure consistent field names
 * Database uses snake_case, static data uses camelCase
 */
export function normalizeSchoolData(school: any) {
  return {
    id: school.id,
    name: school.name,
    type: school.type,
    city: school.city,
    theme: school.theme_id || school.theme,
    theme_id: school.theme_id || school.theme,
    tagline: school.tagline,
    about: school.about,
    primaryColor: school.primary_color || school.primaryColor,
    primary_color: school.primary_color || school.primaryColor,
    secondaryColor: school.secondary_color || school.secondaryColor,
    secondary_color: school.secondary_color || school.secondaryColor,
    logo: school.logo,
    heroImage: school.hero_image || school.heroImage,
    hero_image: school.hero_image || school.heroImage,
    email: school.email,
    phone: school.phone,
    address: school.address,
    contact: school.contact || {
      email: school.email,
      phone: school.phone,
      address: school.address,
    },
    // Include data arrays for components that need them
    programs: school.programs || [],
    events: school.events || [],
    gallery: school.gallery || [],
  };
}

/**
 * Normalize program data
 */
export function normalizeProgramData(program: any) {
  return {
    title: program.title,
    description: program.description,
  };
}

/**
 * Normalize event data
 */
export function normalizeEventData(event: any) {
  return {
    title: event.title,
    date: event.date,
    description: event.description,
  };
}

/**
 * Normalize gallery data
 */
export function normalizeGalleryData(gallery: any) {
  if (!gallery) return [];

  // Handle database format (JSON arrays)
  if (Array.isArray(gallery.images)) {
    return gallery.images.map((url: string, index: number) => ({
      url,
      caption: gallery.captions?.[index] || "",
    }));
  }

  // Handle static format (array of objects)
  if (Array.isArray(gallery)) {
    return gallery;
  }

  return [];
}