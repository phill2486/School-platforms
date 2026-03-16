/**
 * Secondary Theme 3 - Layout Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent theme component.
 * Passes data to Navbar and Footer components.
 */
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ 
  school, 
  children 
}: { 
  school: any; 
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-indigo-50">
      <Navbar school={school} />
      {children}
      <Footer school={school} />
    </div>
  );
}
