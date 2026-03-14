/**
 * Programs Management Page
 * 
 * Allows admins to view, create, edit, and delete school programs.
 * Implements role-based access control and school context isolation.
 */

import { redirect } from "next/navigation";
import Link from "next/link";
import { requirePermission } from "@/lib/auth/rbac";
import { ProgramRepository, SchoolRepository } from "@/lib/db/repositories";
import DeleteProgramButton from "../components/DeleteProgramButton";

export default async function ProgramsPage() {
  // Require permission to manage programs
  let user;
  try {
    user = await requirePermission("MANAGE_PROGRAMS");
  } catch (error) {
    redirect("/admin/login");
  }

  // Get school and programs data
  let school = null;
  let programs: any[] = [];

  try {
    school = await SchoolRepository.getById(user.school_id);
    programs = await ProgramRepository.getBySchoolId(user.school_id);
  } catch (error) {
    console.error("Error loading programs:", error);
  }

  if (!school) {
    redirect("/admin/login?error=no_school");
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Programs</h1>
          <p className="text-gray-600 mt-1">
            Manage academic programs and departments for {school.name}
          </p>
        </div>
        
        <Link
          href="/admin/programs/new"
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Program
        </Link>
      </div>

      {/* Programs List */}
      {programs.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              All Programs ({programs.length})
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {programs.map((program) => (
              <div key={program.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      {program.title}
                    </h3>
                    <p className="text-gray-600 mb-3 line-clamp-2">
                      {program.description}
                    </p>
                    
                    {program.curriculum && (
                      <div className="mb-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {program.curriculum}
                        </span>
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>Order: {program.order}</span>
                      <span>•</span>
                      <span>
                        Created: {new Date(program.created_at || "").toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <Link
                      href={`/admin/programs/${program.id}/edit`}
                      className="inline-flex items-center px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                    >
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </Link>
                    
                    <DeleteProgramButton 
                      programId={program.id} 
                      programTitle={program.title}
                      userRole={user.role}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Empty State
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Programs Yet</h3>
          <p className="text-gray-600 mb-6">
            Get started by creating your first academic program or department.
          </p>
          <Link
            href="/admin/programs/new"
            className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create First Program
          </Link>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">📊</div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{programs.length}</p>
              <p className="text-sm text-gray-600">Total Programs</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">📋</div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {programs.filter(p => p.curriculum).length}
              </p>
              <p className="text-sm text-gray-600">With Curriculum</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">🎯</div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {Math.max(...programs.map(p => p.order), 0)}
              </p>
              <p className="text-sm text-gray-600">Max Order</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}