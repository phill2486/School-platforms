import { normalizeSchoolData, getGalleryData, getEventsData, getProgramsData, normalizeGalleryData } from "@/lib/db/fetch-school-data";
import Layout from "./components/Layout";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import DepartmentsSection from "./components/DepartmentsSection";
import AdmissionsSection from "./components/AdmissionsSection";
import NewsSection from "./components/NewsSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";

/**
 * Secondary Theme 5
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives school data from database or static fallback.
 * Normalizes data to handle both formats (database snake_case and static camelCase).
 * Fetches additional data (gallery, events, programs) separately and passes as props.
 */
export default async function SecondaryTheme5({ school }: { school: any }) {
  // Normalize school data to handle both database and static formats
  const normalizedSchool = normalizeSchoolData(school);

  // Fetch additional data separately
  const galleryData = await getGalleryData(school.id);
  const eventsData = await getEventsData(school.id);
  const programsData = await getProgramsData(school.id);
  
  // Normalize gallery data
  const gallery = normalizeGalleryData(galleryData);
  
  // Use fetched data or fallback to normalized school data
  const events = eventsData.length > 0 ? eventsData : (normalizedSchool.events || []);
  const programs = programsData.length > 0 ? programsData : (normalizedSchool.programs || []);

  return (
    <Layout school={normalizedSchool}>
      <HeroSection school={normalizedSchool} />
      <AboutSection school={normalizedSchool} />
      <DepartmentsSection school={normalizedSchool} programs={programs} />
      <AdmissionsSection school={normalizedSchool} />
      <NewsSection school={normalizedSchool} events={events} />
      <GallerySection school={normalizedSchool} gallery={gallery} />
      <ContactSection school={normalizedSchool} />
    </Layout>
  );
}
