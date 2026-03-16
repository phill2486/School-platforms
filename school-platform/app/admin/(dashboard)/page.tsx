/**
 * Admin Root Page
 * 
 * Simple redirect page that doesn't interfere with middleware
 */

"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminRootPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return; // Still loading

    if (session?.user) {
      // User is authenticated, redirect to dashboard
      router.replace("/admin/dashboard");
    } else {
      // User is not authenticated, redirect to login
      router.replace("/admin/login");
    }
  }, [session, status, router]);

  // Show loading while determining redirect
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-2 text-gray-600">Loading...</p>
      </div>
    </div>
  );
}
