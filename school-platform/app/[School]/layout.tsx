import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SchoolRepository } from "@/lib/db/repositories";

/**
 * Centralized Layout for School Routes
 * 
 * Database-Only Integration
 * 
 * This layout:
 * - Fetches school data from database only
 * - Generates SEO metadata dynamically
 * - Provides error boundary context
 * - Validates school existence before rendering
 * 
 * Data Flow:
 * 1. Fetch from database using SchoolRepository
 * 2. If school not found, trigger 404
 * 3. Generate metadata from fetched school data
 */

// Generate metadata for SEO
export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ School: string }> 
}): Promise<Metadata> {
  const { School: schoolId } = await params;
  
  const school = await SchoolRepository.getById(schoolId);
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
  const dbSchools = await SchoolRepository.getAll();
  return dbSchools.map((school) => ({
    School: school.id,
  }));
}

export default async function SchoolLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ School: string }>;
}) {
  const { School: schoolId } = await params;
  
  const school = await SchoolRepository.getById(schoolId);
  if (!school) {
    notFound();
  }

  // Pass children through - theme components handle their own layouts
  // This layout provides metadata and validation only
  return <>{children}</>;
}
