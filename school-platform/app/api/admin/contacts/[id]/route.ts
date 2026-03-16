/**
 * Contact Item API Routes
 * 
 * Handles individual contact operations
 */

import { NextRequest, NextResponse } from "next/server";
import { withPermission, requireSchoolContext } from "@/lib/auth/rbac";
import { ContactRepository } from "@/lib/db/repositories";
import { UpdateContactSchema } from "@/lib/db/validation";

/**
 * PUT /api/admin/contacts/[id]
 * Update contact status
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return withPermission("VIEW_CONTACTS", async (user) => {
    try {
      const { id } = await params;
      const body = await request.json();
      
      // Get existing contact to verify school ownership
      const existingContact = await ContactRepository.getById(id);
      if (!existingContact) {
        return NextResponse.json(
          { error: "Contact not found" },
          { status: 404 }
        );
      }
      
      // Verify school context
      await requireSchoolContext(existingContact.school_id);
      
      // Validate update data
      const validatedData = UpdateContactSchema.parse(body);
      
      // Update contact
      const updatedRows = await ContactRepository.update(id, validatedData);
      
      if (updatedRows === 0) {
        return NextResponse.json(
          { error: "Contact not found or no changes made" },
          { status: 404 }
        );
      }
      
      // Get updated contact
      const contact = await ContactRepository.getById(id);
      
      return NextResponse.json({ 
        message: "Contact updated successfully",
        contact 
      });
      
    } catch (error) {
      console.error("Error updating contact:", error);
      
      if (error instanceof Error && error.message.includes("validation")) {
        return NextResponse.json(
          { error: "Invalid contact data" },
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
        { error: "Failed to update contact" },
        { status: 500 }
      );
    }
  });
}