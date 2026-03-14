/**
 * Program Form Component
 * 
 * Reusable form for creating and editing programs.
 * Handles validation, submission, and error states.
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Program } from "@/lib/db/validation";

interface ProgramFormProps {
  schoolId: string;
  mode: "create" | "edit";
  program?: Program;
}

export default function ProgramForm({ schoolId, mode, program }: ProgramFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    title: program?.title || "",
    description: program?.description || "",
    curriculum: program?.curriculum || "",
    order: program?.order || 0
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const url = mode === "create" 
        ? "/api/admin/programs"
        : `/api/admin/programs/${program?.id}`;
      
      const method = mode === "create" ? "POST" : "PUT";
      
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          school_id: schoolId
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to save program");
      }

      // Redirect to programs list on success
      router.push("/admin/programs");
      router.refresh();
    } catch (err) {
      console.error("Error saving program:", err);
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Error Message */}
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

      {/* Program Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          Program Title *
        </label>
        <input
          id="title"
          type="text"
          value={formData.title}
          onChange={(e) => handleChange("title", e.target.value)}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          placeholder="e.g., Mathematics, Science, Arts"
          disabled={isLoading}
        />
      </div>

      {/* Program Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          Description *
        </label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
          required
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          placeholder="Describe the program, its objectives, and what students will learn..."
          disabled={isLoading}
        />
      </div>

      {/* Curriculum (Optional) */}
      <div>
        <label htmlFor="curriculum" className="block text-sm font-medium text-gray-700 mb-2">
          Curriculum
        </label>
        <input
          id="curriculum"
          type="text"
          value={formData.curriculum}
          onChange={(e) => handleChange("curriculum", e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          placeholder="e.g., Cambridge, IB, National Curriculum"
          disabled={isLoading}
        />
        <p className="text-sm text-gray-500 mt-1">
          Optional: Specify the curriculum or educational framework used
        </p>
      </div>

      {/* Display Order */}
      <div>
        <label htmlFor="order" className="block text-sm font-medium text-gray-700 mb-2">
          Display Order
        </label>
        <input
          id="order"
          type="number"
          value={formData.order}
          onChange={(e) => handleChange("order", parseInt(e.target.value) || 0)}
          min="0"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          placeholder="0"
          disabled={isLoading}
        />
        <p className="text-sm text-gray-500 mt-1">
          Lower numbers appear first. Use 0 for default ordering.
        </p>
      </div>

      {/* Form Actions */}
      <div className="flex items-center justify-between pt-6 border-t border-gray-200">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          disabled={isLoading}
        >
          Cancel
        </button>
        
        <button
          type="submit"
          disabled={isLoading || !formData.title || !formData.description}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
        >
          {isLoading ? (
            <div className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {mode === "create" ? "Creating..." : "Updating..."}
            </div>
          ) : (
            mode === "create" ? "Create Program" : "Update Program"
          )}
        </button>
      </div>
    </form>
  );
}