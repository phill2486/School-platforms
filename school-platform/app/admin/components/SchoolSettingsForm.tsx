/**
 * School Settings Form Component
 * 
 * Form for updating school profile information including
 * basic details, contact info, and branding elements.
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { School } from "@/lib/db/validation";

interface SchoolSettingsFormProps {
  school: School;
  userRole: string;
}

export default function SchoolSettingsForm({ school, userRole }: SchoolSettingsFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  const [formData, setFormData] = useState({
    name: school.name,
    tagline: school.tagline,
    about: school.about,
    email: school.email,
    phone: school.phone,
    address: school.address,
    primary_color: school.primary_color,
    secondary_color: school.secondary_color,
    logo: school.logo,
    hero_image: school.hero_image
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`/api/admin/schools/${school.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to update school settings");
      }

      setSuccess("School settings updated successfully!");
      router.refresh();
    } catch (err) {
      console.error("Error updating school settings:", err);
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Only super_admin and school_admin can edit settings
  const canEdit = ["super_admin", "school_admin"].includes(userRole);

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Status Messages */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-sm text-green-600">{success}</p>
          </div>
        </div>
      )}

      {/* Basic Information */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-gray-900">Basic Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              School Name *
            </label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              required
              disabled={!canEdit || isLoading}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50"
            />
          </div>

          <div>
            <label htmlFor="tagline" className="block text-sm font-medium text-gray-700 mb-2">
              Tagline *
            </label>
            <input
              id="tagline"
              type="text"
              value={formData.tagline}
              onChange={(e) => handleChange("tagline", e.target.value)}
              required
              disabled={!canEdit || isLoading}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50"
              placeholder="A brief motto or description"
            />
          </div>
        </div>

        <div>
          <label htmlFor="about" className="block text-sm font-medium text-gray-700 mb-2">
            About School *
          </label>
          <textarea
            id="about"
            value={formData.about}
            onChange={(e) => handleChange("about", e.target.value)}
            required
            rows={4}
            disabled={!canEdit || isLoading}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50"
            placeholder="Describe your school's mission, values, and what makes it special..."
          />
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-gray-900">Contact Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              required
              disabled={!canEdit || isLoading}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number *
            </label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              required
              disabled={!canEdit || isLoading}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50"
            />
          </div>
        </div>

        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
            Physical Address *
          </label>
          <textarea
            id="address"
            value={formData.address}
            onChange={(e) => handleChange("address", e.target.value)}
            required
            rows={2}
            disabled={!canEdit || isLoading}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50"
            placeholder="Full address including city and postal code"
          />
        </div>
      </div>

      {/* Branding */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-gray-900">Branding & Media</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="primary_color" className="block text-sm font-medium text-gray-700 mb-2">
              Primary Color *
            </label>
            <div className="flex items-center space-x-3">
              <input
                id="primary_color"
                type="color"
                value={formData.primary_color}
                onChange={(e) => handleChange("primary_color", e.target.value)}
                disabled={!canEdit || isLoading}
                className="w-12 h-12 border border-gray-300 rounded-lg disabled:opacity-50"
              />
              <input
                type="text"
                value={formData.primary_color}
                onChange={(e) => handleChange("primary_color", e.target.value)}
                disabled={!canEdit || isLoading}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50"
                placeholder="#000000"
              />
            </div>
          </div>

          <div>
            <label htmlFor="secondary_color" className="block text-sm font-medium text-gray-700 mb-2">
              Secondary Color *
            </label>
            <div className="flex items-center space-x-3">
              <input
                id="secondary_color"
                type="color"
                value={formData.secondary_color}
                onChange={(e) => handleChange("secondary_color", e.target.value)}
                disabled={!canEdit || isLoading}
                className="w-12 h-12 border border-gray-300 rounded-lg disabled:opacity-50"
              />
              <input
                type="text"
                value={formData.secondary_color}
                onChange={(e) => handleChange("secondary_color", e.target.value)}
                disabled={!canEdit || isLoading}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50"
                placeholder="#000000"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="logo" className="block text-sm font-medium text-gray-700 mb-2">
              Logo URL *
            </label>
            <input
              id="logo"
              type="url"
              value={formData.logo}
              onChange={(e) => handleChange("logo", e.target.value)}
              required
              disabled={!canEdit || isLoading}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50"
              placeholder="https://example.com/logo.png"
            />
          </div>

          <div>
            <label htmlFor="hero_image" className="block text-sm font-medium text-gray-700 mb-2">
              Hero Image URL *
            </label>
            <input
              id="hero_image"
              type="url"
              value={formData.hero_image}
              onChange={(e) => handleChange("hero_image", e.target.value)}
              required
              disabled={!canEdit || isLoading}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50"
              placeholder="https://example.com/hero.jpg"
            />
          </div>
        </div>
      </div>

      {/* Form Actions */}
      {canEdit && (
        <div className="flex items-center justify-end pt-6 border-t border-gray-200">
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
          >
            {isLoading ? (
              <div className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Updating...
              </div>
            ) : (
              "Update Settings"
            )}
          </button>
        </div>
      )}

      {!canEdit && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-700">
            You don't have permission to edit school settings. Contact a school administrator for changes.
          </p>
        </div>
      )}
    </form>
  );
}