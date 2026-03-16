/**
 * Programs Manager Component
 * 
 * Handles program management with create, edit, and delete functionality
 */

"use client";

import { useState } from "react";
import { Program } from "@/lib/db/validation";
import ProgramForm from "./ProgramForm";

interface ProgramsManagerProps {
  programs: Program[];
  schoolId: string;
}

export default function ProgramsManager({ programs: initialPrograms, schoolId }: ProgramsManagerProps) {
  const [programs, setPrograms] = useState<Program[]>(initialPrograms);
  const [showForm, setShowForm] = useState(false);
  const [editingProgram, setEditingProgram] = useState<Program | null>(null);
  const [message, setMessage] = useState("");

  const handleProgramSaved = (savedProgram: Program) => {
    if (editingProgram) {
      // Update existing program
      setPrograms(programs.map(p => p.id === savedProgram.id ? savedProgram : p));
      setMessage("Program updated successfully!");
    } else {
      // Add new program
      setPrograms([...programs, savedProgram]);
      setMessage("Program created successfully!");
    }
    
    setShowForm(false);
    setEditingProgram(null);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleDeleteProgram = async (programId: string) => {
    if (!confirm("Are you sure you want to delete this program?")) return;

    try {
      const response = await fetch(`/api/admin/programs/${programId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setPrograms(programs.filter(p => p.id !== programId));
        setMessage("Program deleted successfully!");
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Failed to delete program");
      }
    } catch (error) {
      setMessage("Failed to delete program");
    }
  };

  const handleEditProgram = (program: Program) => {
    setEditingProgram(program);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingProgram(null);
  };
  return (
    <div className="space-y-6">
      {message && (
        <div className={`p-4 rounded-md ${
          message.includes("successfully") 
            ? "bg-green-50 text-green-800" 
            : "bg-red-50 text-red-800"
        }`}>
          {message}
        </div>
      )}

      {/* Add Program Button */}
      {!showForm && (
        <div className="flex justify-end">
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
          >
            Add Program
          </button>
        </div>
      )}

      {/* Program Form */}
      {showForm && (
        <ProgramForm
          program={editingProgram}
          schoolId={schoolId}
          onSave={handleProgramSaved}
          onCancel={handleCancelForm}
        />
      )}

      {/* Programs List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            All Programs ({programs.length})
          </h3>
        </div>
        
        {programs.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <p>No programs created yet. Add your first program to get started.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {programs.map((program) => (
              <div key={program.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="text-lg font-medium text-gray-900">{program.title}</h4>
                    <p className="text-gray-600 mt-1">{program.description}</p>
                    {program.curriculum && (
                      <p className="text-sm text-gray-500 mt-2">Curriculum: {program.curriculum}</p>
                    )}
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => handleEditProgram(program)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteProgram(program.id)}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
