/**
 * Contacts API Route
 * 
 * GET: List all contact submissions for the admin dashboard
 * Includes CSRF protection and input sanitization for mutating requests
 */

import { NextRequest, NextResponse } from "next/server";
import { ContactRepository } from "@/lib/db/repositories";
import { requireAuth, requireSchoolContext } from "@/lib/auth/rbac";
import { validateCSRF } from "@/lib/middleware/csrf-middleware";
import { sanitizeRequestBody } from "@/lib/sanitize";

export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth();
    const schoolId = await requireSchoolContext();
    const contacts = await ContactRepository.getBySchoolId(schoolId);
    return NextResponse.json({ contacts });
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized or error fetching contacts" }, { status: 401 });
  }
}

export async function POST(request: NextRequest) {
  try {
    // Validate CSRF token
    const csrfError = validateCSRF(request);
    if (csrfError) {
      return csrfError;
    }

    const user = await requireAuth();
    const schoolId = await requireSchoolContext();
    const rawBody = await request.json();
    
    // Sanitize all string fields in the request body
    const sanitizedBody = sanitizeRequestBody(rawBody);
    
    // Create contact with sanitized data
    const contactId = await ContactRepository.create({
      school_id: schoolId,
      name: sanitizedBody.name,
      email: sanitizedBody.email,
      phone: sanitizedBody.phone,
      message: sanitizedBody.message,
    });
    
    return NextResponse.json({ 
      message: "Contact created successfully",
      contactId 
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized or error creating contact" }, { status: 401 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    // Validate CSRF token
    const csrfError = validateCSRF(request);
    if (csrfError) {
      return csrfError;
    }

    const user = await requireAuth();
    const schoolId = await requireSchoolContext();
    const rawBody = await request.json();
    
    // Sanitize all string fields in the request body
    const sanitizedBody = sanitizeRequestBody(rawBody);
    
    // Update contact with sanitized data
    const contactId = sanitizedBody.id;
    if (!contactId) {
      return NextResponse.json({ error: "Contact ID is required" }, { status: 400 });
    }
    
    await ContactRepository.update(contactId, {
      name: sanitizedBody.name,
      email: sanitizedBody.email,
      phone: sanitizedBody.phone,
      message: sanitizedBody.message,
      status: sanitizedBody.status,
    });
    
    return NextResponse.json({ message: "Contact updated successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized or error updating contact" }, { status: 401 });
  }
}
