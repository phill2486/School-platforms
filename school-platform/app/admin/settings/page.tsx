/**
 * School Settings Page
 * 
 * Allows school admins to update school profile information,
 * contact details, branding, and other settings.
 */

import { redirect } from "next/navigation";
import { requirePermission } from "@/lib/auth/rbac";
import { SchoolRepository } from "@/lib/db/repositories";
import SchoolSettingsForm from "../components/SchoolSettingsForm";

export default async function SettingsPage() {
  // Require permission to manage school settings
  let user;
  try {
    user = await requirePermission("MANAGE_SCHOOL_SETTINGS");
  } catch (error) {
    redirect("/admin/login");
  }

  // Get school data
  let school = null;
  try {
    school = await SchoolRepository.getById(user.school_id);
  } catch (error) {
    console.error("Error loading school:", error);
  }

  if (!school) {
    redirect("/admin/login?error=no_school");
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">School Settings</h1>
        <p className="text-gray-600 mt-1">
          Manage your school's profile, contact information, and branding
        </p>
      </div>

      {/* Settings Form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">School Profile</h2>
          <p className="text-sm text-gray-600 mt-1">
            Update your school's public information and appearance
          </p>
        </div>
        
        <div className="p-6">
          <SchoolSettingsForm school={school} userRole={user.role} />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Public Website</h3>
          <p className="text-gray-600 text-sm mb-4">
            View how your school appears to visitors
          </p>
          <a
            href={`/${school.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            View Public Site
          </a>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Theme Preview</h3>
          <p className="text-gray-600 text-sm mb-4">
            Current theme: <span className="font-medium capitalize">{school.theme_id}</span>
          </p>
          <div className="flex items-center space-x-2">
            <div 
              className="w-6 h-6 rounded"
              style={{ backgroundColor: school.primary_color }}
              title="Primary Color"
            />
            <div 
              className="w-6 h-6 rounded"
              style={{ backgroundColor: school.secondary_color }}
              title="Secondary Color"
            />
            <span className="text-sm text-gray-500 ml-2">School Colors</span>
          </div>
        </div>
      </div>

      {/* School Statistics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">School Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-1">School Type</h4>
            <p className="text-gray-600 capitalize">{school.type}</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-1">Location</h4>
            <p className="text-gray-600">{school.city}</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-1">Theme</h4>
            <p className="text-gray-600 capitalize">{school.theme_id}</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-1">Last Updated</h4>
            <p className="text-gray-600">
              {school.updated_at 
                ? new Date(school.updated_at).toLocaleDateString()
                : "Never"
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}