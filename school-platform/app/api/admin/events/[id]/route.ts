/**
 * Event Item API Routes
 * 
 * Handles individual event operations
 */

import { NextRequest, NextResponse } from "next/server";
import { withPermission, requireSchoolContext } from "@/lib/auth/rbac";
import { EventRepository } from "@/lib/db/repositories";
import { UpdateEventSchema } from "@/lib/db/validation";

/**
 * PUT /api/admin/events/[id]
 * Update event
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return withPermission("MANAGE_EVENTS", async (user) => {
    try {
      const { id } = await params;
      const body = await request.json();
      
      // Get existing event to verify school ownership
      const existingEvent = await EventRepository.getById(id);
      if (!existingEvent) {
        return NextResponse.json(
          { error: "Event not found" },
          { status: 404 }
        );
      }
      
      // Verify school context
      await requireSchoolContext(existingEvent.school_id);
      
      // Validate update data
      const validatedData = UpdateEventSchema.parse(body);
      
      // Update event
      const updatedRows = await EventRepository.update(id, validatedData);
      
      if (updatedRows === 0) {
        return NextResponse.json(
          { error: "Event not found or no changes made" },
          { status: 404 }
        );
      }
      
      // Get updated event
      const event = await EventRepository.getById(id);
      
      return NextResponse.json({ 
        message: "Event updated successfully",
        event 
      });
      
    } catch (error) {
      console.error("Error updating event:", error);
      
      if (error instanceof Error && error.message.includes("validation")) {
        return NextResponse.json(
          { error: "Invalid event data" },
          { status: 400 }
        );
      }
      
      if (error instanceof Error && error.message.includes("Access denied")) {
        return NextResponse.json(
          { error: "Access denied" },
          { status: 403 }
        );
      }
      
      return NextResponse.json(
        { error: "Failed to update event" },
        { status: 500 }
      );
    }
  });
}

/**
 * DELETE /api/admin/events/[id]
 * Delete event
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return withPermission("MANAGE_EVENTS", async (user) => {
    try {
      const { id } = await params;
      
      // Get existing event to verify school ownership
      const existingEvent = await EventRepository.getById(id);
      if (!existingEvent) {
        return NextResponse.json(
          { error: "Event not found" },
          { status: 404 }
        );
      }
      
      // Verify school context
      await requireSchoolContext(existingEvent.school_id);
      
      // Delete event
      const deletedRows = await EventRepository.delete(id);
      
      if (deletedRows === 0) {
        return NextResponse.json(
          { error: "Event not found" },
          { status: 404 }
        );
      }
      
      return NextResponse.json({ 
        message: "Event deleted successfully"
      });
      
    } catch (error) {
      console.error("Error deleting event:", error);
      
      if (error instanceof Error && error.message.includes("Access denied")) {
        return NextResponse.json(
          { error: "Access denied" },
          { status: 403 }
        );
      }
      
      return NextResponse.json(
        { error: "Failed to delete event" },
        { status: 500 }
      );
    }
  });
}