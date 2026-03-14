import Navbar from "./Navbar";
import Footer from "./Footer";

/**
 * Primary Theme 5 - Layout Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent theme component.
 * Passes data to Navbar and Footer components.
 */
export default function Layout({ 
  school, 
  children 
}: { 
  school: any; 
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50">
      <Navbar school={school} />
      {children}
      <Footer school={school} />
    </div>
  );
}
