/**
 * Admissions Management Page
 * 
 * Displays contact form submissions and admission inquiries.
 * Allows admins to view, respond to, and manage contact requests.
 */

import { redirect } from "next/navigation";
import { requirePermission } from "@/lib/auth/rbac";
import { ContactRepository, SchoolRepository } from "@/lib/db/repositories";

export default async function AdmissionsPage() {
  // Require permission to view contacts
  let user;
  try {
    user = await requirePermission("VIEW_CONTACTS");
  } catch (error) {
    redirect("/admin/login");
  }

  // Get school and contacts data
  let school = null;
  let contacts: any[] = [];

  try {
    school = await SchoolRepository.getById(user.school_id);
    contacts = await ContactRepository.getBySchoolId(user.school_id);
  } catch (error) {
    console.error("Error loading contacts:", error);
  }

  if (!school) {
    redirect("/admin/login?error=no_school");
  }

  // Group contacts by status
  const newContacts = contacts.filter(c => c.status === "new");
  const readContacts = contacts.filter(c => c.status === "read");
  const repliedContacts = contacts.filter(c => c.status === "replied");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admissions & Contacts</h1>
        <p className="text-gray-600 mt-1">
          Manage admission inquiries and contact form submissions for {school.name}
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">📧</div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{contacts.length}</p>
              <p className="text-sm text-gray-600">Total Contacts</p>
            </div>
          </div>
        </div>
        
        <div className="bg-orange-50 rounded-lg shadow-sm border border-orange-200 p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">🆕</div>
            <div>
              <p className="text-2xl font-bold text-orange-600">{newContacts.length}</p>
              <p className="text-sm text-gray-600">New Inquiries</p>
            </div>
          </div>
        </div>
        
        <div className="bg-blue-50 rounded-lg shadow-sm border border-blue-200 p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">👀</div>
            <div>
              <p className="text-2xl font-bold text-blue-600">{readContacts.length}</p>
              <p className="text-sm text-gray-600">Read</p>
            </div>
          </div>
        </div>
        
        <div className="bg-green-50 rounded-lg shadow-sm border border-green-200 p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">✅</div>
            <div>
              <p className="text-2xl font-bold text-green-600">{repliedContacts.length}</p>
              <p className="text-sm text-gray-600">Replied</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contacts List */}
      {contacts.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              All Contacts ({contacts.length})
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {contacts.map((contact) => (
              <div key={contact.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-medium text-gray-900">
                        {contact.name}
                      </h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        contact.status === "new" 
                          ? "bg-orange-100 text-orange-800"
                          : contact.status === "read"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}>
                        {contact.status}
                      </span>
                    </div>
                    
                    <div className="space-y-2 mb-3">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Email:</span> {contact.email}
                      </p>
                      {contact.phone && (
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Phone:</span> {contact.phone}
                        </p>
                      )}
                    </div>
                    
                    <p className="text-gray-700 mb-3">
                      {contact.message}
                    </p>
                    
                    <p className="text-xs text-gray-500">
                      Submitted: {new Date(contact.created_at || "").toLocaleString()}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    {contact.status === "new" && (
                      <button className="inline-flex items-center px-3 py-1.5 text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors">
                        Mark as Read
                      </button>
                    )}
                    
                    <a
                      href={`mailto:${contact.email}?subject=Re: Your inquiry about ${school.name}`}
                      className="inline-flex items-center px-3 py-1.5 text-sm bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors"
                    >
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Reply
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Empty State
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="text-6xl mb-4">📬</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Contact Submissions</h3>
          <p className="text-gray-600 mb-6">
            Contact form submissions and admission inquiries will appear here.
          </p>
          <a
            href={`/${school.id}/contact`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            View Contact Page
          </a>
        </div>
      )}
    </div>
  );
}