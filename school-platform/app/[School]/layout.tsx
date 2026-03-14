import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SchoolRepository } from "@/lib/db/repositories";
import { schools } from "../../data/schools";

type SchoolKey = keyof typeof schools;

/**
 * Centralized Layout for School Routes
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * This layout:
 * - Fetches school data from database (with fallback to static data)
 * - Generates SEO metadata dynamically
 * - Provides error boundary context
 * - Validates school existence before rendering
 * 
 * Data Flow:
 * 1. Try to fetch from database using SchoolRepository
 * 2. If database fails or school not found, fall back to static schools.ts
 * 3. If neither source has data, trigger 404
 * 4. Generate metadata from fetched school data
 */

// Generate metadata for SEO
export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ School: string }> 
}): Promise<Metadata> {
  const { School: schoolId } = await params;
  
  // Try database first, fall back to static data
  let school = null;
  
  try {
    school = await SchoolRepository.getById(schoolId);
  } catch (error) {
    console.warn(`Database error fetching school ${schoolId}, using static data:`, error);
    school = schools[schoolId as SchoolKey] || null;
  }

  if (!school) {
    return {
      title: "School Not Found",
      description: "The requested school could not be found.",
    };
  }

  return {
    title: `${school.name} - ${school.tagline}`,
    description: school.about,
    keywords: `${school.type} school, ${school.city}, Uganda, education, ${school.name}`,
    openGraph: {
      title: school.name,
      description: school.tagline,
      type: "website",
    },
  };
}

// Generate static params for all schools (optional - for static generation)
// This ensures all 30 schools are pre-rendered at build time
export async function generateStaticParams() {
  try {
    // Try to fetch from database
    const dbSchools = await SchoolRepository.getAll();
    return dbSchools.map((school) => ({
      School: school.id,
    }));
  } catch (error) {
    console.warn("Database error in generateStaticParams, using static data:", error);
    // Fall back to static data
    return Object.keys(schools).map((schoolId) => ({
      School: schoolId,
    }));
  }
}

export default async function SchoolLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ School: string }>;
}) {
  const { School: schoolId } = await params;
  
  // Try database first, fall back to static data
  let school = null;
  
  try {
    school = await SchoolRepository.getById(schoolId);
  } catch (error) {
    console.warn(`Database error fetching school ${schoolId}, using static data:`, error);
    school = schools[schoolId as SchoolKey] || null;
  }

  // Validate school exists
  if (!school) {
    notFound();
  }

  // Pass children through - theme components handle their own layouts
  // This layout provides metadata and validation only
  return <>{children}</>;
}
