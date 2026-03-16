/**
 * Admin Events Page
 * 
 * Manages school events with create, edit, and delete functionality
 */

import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/config";
import { EventRepository } from "@/lib/db/repositories";
import { requireSchoolContext } from "@/lib/auth/rbac";
import EventsManager from "./components/EventsManager";

export default async function AdminEventsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  try {
    // Get school context
    const schoolId = await requireSchoolContext();
    
    // Get events data
    const events = await EventRepository.getBySchoolId(schoolId);

    return (
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Events Manager</h1>
          <p className="text-gray-600 mt-1">Create and manage your school's events and news</p>
        </div>

        {/* Events Manager */}
        <EventsManager events={events} schoolId={schoolId} />
      </div>
    );
  } catch (error) {
    console.error("Events page error:", error);
    redirect("/admin/dashboard");
  }
}
