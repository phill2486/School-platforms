/**
 * Admin Login Layout
 * 
 * Provides a clean layout for the admin login page without the main admin navigation.
 * This layout is separate from the main admin layout to avoid authentication loops.
 */

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Login - School Platform",
  description: "Secure admin login for school platform management",
  robots: "noindex, nofollow", // Prevent search engines from indexing admin pages
};

export default function AdminLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {children}
    </div>
  );
}
