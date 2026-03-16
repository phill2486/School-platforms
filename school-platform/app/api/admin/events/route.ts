/**
 * Events API Routes
 * 
 * Handles CRUD operations for events with proper authentication and school isolation
 */

import { NextRequest, NextResponse } from "next/server";
import { withPermission, requireSchoolContext } from "@/lib/auth/rbac";
import { EventRepository } from "@/lib/db/repositories";
import { CreateEventSchema } from "@/lib/db/validation";

/**
 * GET /api/admin/events
 * Get all events for the user's school
 */
export async function GET(request: NextRequest) {
  return withPermission("MANAGE_EVENTS", async (user) => {
    try {
      const schoolId = await requireSchoolContext();
      const events = await EventRepository.getBySchoolId(schoolId);
      
      return NextResponse.json({ events });
    } catch (error) {
      console.error("Error fetching events:", error);
      return NextResponse.json(
        { error: "Failed to fetch events" },
        { status: 500 }
      );
    }
  });
}

/**
 * POST /api/admin/events
 * Create a new event
 */
export async function POST(request: NextRequest) {
  return withPermission("MANAGE_EVENTS", async (user) => {
    try {
      const body = await request.json();
      
      // Validate request data
      const validatedData = CreateEventSchema.parse(body);
      
      // Ensure school context matches user's school
      const schoolId = await requireSchoolContext(validatedData.school_id);
      
      // Create event
      const eventId = await EventRepository.create({
        ...validatedData,
        school_id: schoolId
      });
      
      // Get created event
      const event = await EventRepository.getById(eventId);
      
      return NextResponse.json({ 
        message: "Event created successfully",
        event 
      }, { status: 201 });
      
    } catch (error) {
      console.error("Error creating event:", error);
      
      if (error instanceof Error && error.message.includes("validation")) {
        return NextResponse.json(
          { error: "Invalid event data" },
          { status: 400 }
        );
      }
      
      return NextResponse.json(
        { error: "Failed to create event" },
        { status: 500 }
      );
    }
  });
}