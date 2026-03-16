/**
 * Program Form Component
 * 
 * Form for creating and editing programs
 */

"use client";

import { useState } from "react";
import { Program } from "@/lib/db/validation";

interface ProgramFormProps {
  program?: Program | null;
  schoolId: string;
  onSave: (program: Program) => void;
  onCancel: () => void;
}

export default function ProgramForm({ program, schoolId, onSave, onCancel }: ProgramFormProps) {
  const [formData, setFormData] = useState({
    title: program?.title || "",
    description: program?.description || "",
    curriculum: program?.curriculum || "",
  });
  
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const url = program ? `/api/admin/programs/${program.id}` : "/api/admin/programs";
      const method = program ? "PUT" : "POST";
      
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          school_id: schoolId,
          order: program?.order || 1,
        }),
      });

      if (response.ok) {
        const result = await response.json();
        onSave(result.program);
      } else {
        const error = await response.json();
        alert(error.error || "Failed to save program");
      }
    } catch (error) {
      alert("Failed to save program");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">
          {program ? "Edit Program" : "Add New Program"}
        </h3>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Program Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Curriculum */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Curriculum Details (Optional)
          </label>
          <textarea
            name="curriculum"
            value={formData.curriculum}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Additional curriculum information..."
          />
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-lg font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg font-medium"
          >
            {isLoading ? "Saving..." : (program ? "Update Program" : "Create Program")}
          </button>
        </div>
      </form>
    </div>
  );
}
