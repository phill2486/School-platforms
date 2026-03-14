import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import Layout from "./components/Layout";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import DepartmentsSection from "./components/DepartmentsSection";
import AdmissionsSection from "./components/AdmissionsSection";
import NewsSection from "./components/NewsSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";

/**
 * Secondary Theme 2
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives school data from database or static fallback.
 * Normalizes data to handle both formats (database snake_case and static camelCase).
 * Passes normalized data to child components.
 */
export default function SecondaryTheme2({ school }: { school: any }) {
  // Normalize school data to handle both database and static formats
  const normalizedSchool = normalizeSchoolData(school);

  return (
    <Layout school={normalizedSchool}>
      <HeroSection school={normalizedSchool} />
      <AboutSection school={normalizedSchool} />
      <DepartmentsSection school={normalizedSchool} />
      <AdmissionsSection school={normalizedSchool} />
      <NewsSection school={normalizedSchool} />
      <GallerySection school={normalizedSchool} />
      <ContactSection school={normalizedSchool} />
    </Layout>
  );
}
