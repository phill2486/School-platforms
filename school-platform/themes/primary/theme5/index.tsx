import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import Layout from "./components/Layout";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProgramsSection from "./components/ProgramsSection";
import EventsSection from "./components/EventsSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";

/**
 * Primary Theme 5
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives school data from database or static fallback.
 * Normalizes data to handle both formats (database snake_case and static camelCase).
 * Passes normalized data to child components.
 */
export default function PrimaryTheme5({ school }: { school: any }) {
  // Normalize school data to handle both database and static formats
  const normalizedSchool = normalizeSchoolData(school);

  return (
    <Layout school={normalizedSchool}>
      <HeroSection school={normalizedSchool} />
      <AboutSection school={normalizedSchool} />
      <ProgramsSection school={normalizedSchool} />
      <EventsSection school={normalizedSchool} />
      <GallerySection school={normalizedSchool} />
      <ContactSection school={normalizedSchool} />
    </Layout>
  );
}
