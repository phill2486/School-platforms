/**
 * School Data Fetching Utility
 * 
 * PHASE 2: Database Integration
 * 
 * Provides unified data fetching with fallback logic:
 * 1. Try to fetch from database
 * 2. If database fails, fall back to static data
 * 3. Combine database and static data seamlessly
 * 
 * This utility ensures the application continues to work
 * even if the database is temporarily unavailable.
 */

import { SchoolRepository, ProgramRepository, EventRepository, GalleryRepository } from "./repositories";
import { schools } from "@/data/schools";
import type { School as DBSchool, Program, Event, Gallery } from "./validation";

type SchoolKey = keyof typeof schools;

/**
 * Get school by ID with fallback to static data
 */
export async function getSchoolData(schoolId: string): Promise<DBSchool | typeof schools[SchoolKey] | null> {
  try {
    // Try database first
    const dbSchool = await SchoolRepository.getById(schoolId);
    if (dbSchool) {
      return dbSchool;
    }
  } catch (error) {
    console.warn(`Database error fetching school ${schoolId}:`, error);
  }

  // Fall back to static data
  const staticSchool = schools[schoolId as SchoolKey];
  return staticSchool || null;
}

/**
 * Get programs for a school with fallback to static data
 */
export async function getProgramsData(schoolId: string): Promise<Program[] | any[]> {
  try {
    // Try database first
    const dbPrograms = await ProgramRepository.getBySchoolId(schoolId);
    if (dbPrograms && dbPrograms.length > 0) {
      return dbPrograms;
    }
  } catch (error) {
    console.warn(`Database error fetching programs for ${schoolId}:`, error);
  }

  // Fall back to static data
  const staticSchool = schools[schoolId as SchoolKey];
  return staticSchool?.programs || [];
}

/**
 * Get events for a school with fallback to static data
 */
export async function getEventsData(schoolId: string): Promise<Event[] | any[]> {
  try {
    // Try database first
    const dbEvents = await EventRepository.getBySchoolId(schoolId);
    if (dbEvents && dbEvents.length > 0) {
      return dbEvents;
    }
  } catch (error) {
    console.warn(`Database error fetching events for ${schoolId}:`, error);
  }

  // Fall back to static data
  const staticSchool = schools[schoolId as SchoolKey];
  return staticSchool?.events || [];
}

/**
 * Get gallery for a school with fallback to static data
 */
export async function getGalleryData(schoolId: string): Promise<Gallery | any | null> {
  try {
    // Try database first
    const dbGallery = await GalleryRepository.getBySchoolId(schoolId);
    if (dbGallery) {
      return dbGallery;
    }
  } catch (error) {
    console.warn(`Database error fetching gallery for ${schoolId}:`, error);
  }

  // Fall back to static data
  const staticSchool = schools[schoolId as SchoolKey];
  if (staticSchool?.gallery) {
    // Convert static gallery format to database format
    return {
      id: `gal_${schoolId}`,
      school_id: schoolId,
      title: "School Gallery",
      images: staticSchool.gallery.map(g => g.url),
      captions: staticSchool.gallery.map(g => g.caption),
      order: 0,
    };
  }

  return null;
}

/**
 * Get all schools with fallback to static data
 */
export async function getAllSchoolsData(): Promise<(DBSchool | typeof schools[SchoolKey])[]> {
  try {
    // Try database first
    const dbSchools = await SchoolRepository.getAll();
    if (dbSchools && dbSchools.length > 0) {
      return dbSchools;
    }
  } catch (error) {
    console.warn("Database error fetching all schools:", error);
  }

  // Fall back to static data
  return Object.values(schools);
}

/**
 * Get schools by type with fallback to static data
 */
export async function getSchoolsByTypeData(
  type: "nursery" | "primary" | "secondary"
): Promise<(DBSchool | typeof schools[SchoolKey])[]> {
  try {
    // Try database first
    const dbSchools = await SchoolRepository.getByType(type);
    if (dbSchools && dbSchools.length > 0) {
      return dbSchools;
    }
  } catch (error) {
    console.warn(`Database error fetching ${type} schools:`, error);
  }

  // Fall back to static data
  return Object.values(schools).filter(s => s.type === type);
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
