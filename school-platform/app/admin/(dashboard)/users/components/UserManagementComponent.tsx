"use client";

import { useState, useEffect, useCallback } from "react";
import { User, CreateUser, UpdateUser } from "@/lib/db/validation";

interface CurrentUser {
  id: string;
  role: "super_admin" | "school_admin" | "editor";
  school_id: string;
  name: string;
  email: string;
}

interface School {
  id: string;
  name: string;
}

interface UserManagementComponentProps {
  currentUser: CurrentUser;
}

interface Toast {
  id: string;
  type: "success" | "error";
  message: string;
}

interface CreateUserForm {
  name: string;
  email: string;
  password: string;
  role: "super_admin" | "school_admin" | "editor";
  school_id: string;
}

interface EditUserForm {
  name: string;
  email: string;
  role: "super_admin" | "school_admin" | "editor";
  school_id: string;
}

export default function UserManagementComponent({ currentUser }: UserManagementComponentProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showConfirmDialog, setShowConfirmDialog] = useState<{
    show: boolean;
    userId: string;
    userName: string;
    action: "deactivate" | "reactivate";
  }>({ show: false, userId: "", userName: "", action: "deactivate" });
  const [createForm, setCreateForm] = useState<CreateUserForm>({
    name: "",
    email: "",
    password: "",
    role: "editor",
    school_id: currentUser.school_id,
  });
  const [editForm, setEditForm] = useState<EditUserForm>({
    name: "",
    email: "",
    role: "editor",
    school_id: "",
  });
  const [createError, setCreateError] = useState("");
  const [editError, setEditError] = useState("");

  // Toast management
  const addToast = (type: "success" | "error", message: string) => {
    const id = Math.random().toString(36).substring(2, 11);
    const newToast: Toast = { id, type, message };
    setToasts(prev => [...prev, newToast]);
    
    if (type === "success") {
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 3000);
    }
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Debounced search function
  const debouncedSearch = useCallback((term: string) => {
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }
    
    const timeout = setTimeout(() => {
      fetchUsers(term);
    }, 300);
    
    setSearchTimeout(timeout);
  }, [searchTimeout]);

  // Fetch users with search and filter
  const fetchUsers = async (search?: string) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (roleFilter) params.append("role", roleFilter);
      if (search) params.append("search", search);
      
      const response = await fetch(`/api/admin/users?${params}`);
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users || []);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      addToast("error", "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  // Fetch schools for super admin
  const fetchSchools = async () => {
    if (currentUser.role === "super_admin") {
      try {
        const response = await fetch("/api/admin/schools");
        if (response.ok) {
          const data = await response.json();
          setSchools(data.schools || []);
        }
      } catch (error) {
        console.error("Error fetching schools:", error);
      }
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchSchools();
  }, [roleFilter]);

  useEffect(() => {
    if (searchTerm) {
      debouncedSearch(searchTerm);
    } else {
      fetchUsers();
    }
  }, [searchTerm, debouncedSearch]);

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  // Create user
  const handleCreateUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCreateError("");
    
    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createForm),
      });
      
      if (response.ok) {
        setShowCreateForm(false);
        setCreateForm({
          name: "",
          email: "",
          password: "",
          role: "editor",
          school_id: currentUser.school_id,
        });
        fetchUsers(searchTerm);
        addToast("success", "User created successfully");
      } else {
        const data = await response.json();
        setCreateError(data.error || "Failed to create user");
      }
    } catch (error) {
      setCreateError("Failed to create user");
    }
  };

  // Edit user
  const handleEditUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingUser) return;
    
    setEditError("");
    
    try {
      const response = await fetch(`/api/admin/users/${editingUser.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      
      if (response.ok) {
        setEditingUser(null);
        fetchUsers(searchTerm);
        addToast("success", "User updated successfully");
      } else {
        const data = await response.json();
        setEditError(data.error || "Failed to update user");
      }
    } catch (error) {
      setEditError("Failed to update user");
    }
  };

  // Open edit modal
  const openEditModal = (user: User) => {
    setEditingUser(user);
    setEditForm({
      name: user.name,
      email: user.email,
      role: user.role,
      school_id: user.school_id,
    });
    setEditError("");
  };

  // Confirm deactivate/reactivate
  const confirmToggleActive = (user: User) => {
    setShowConfirmDialog({
      show: true,
      userId: user.id,
      userName: user.name,
      action: user.is_active ? "deactivate" : "reactivate",
    });
  };

  // Toggle user active status
  const handleToggleActive = async () => {
    const { userId, action } = showConfirmDialog;
    
    try {
      if (action === "deactivate") {
        const response = await fetch(`/api/admin/users/${userId}`, {
          method: "DELETE"
        });
        if (response.ok) {
          fetchUsers(searchTerm);
          addToast("success", "User deactivated successfully");
        } else {
          const data = await response.json();
          addToast("error", data.error || "Failed to deactivate user");
        }
      } else {
        const response = await fetch(`/api/admin/users/${userId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ is_active: true })
        });
        if (response.ok) {
          fetchUsers(searchTerm);
          addToast("success", "User reactivated successfully");
        } else {
          const data = await response.json();
          addToast("error", data.error || "Failed to reactivate user");
        }
      }
    } catch (error) {
      addToast("error", `Failed to ${action} user`);
    } finally {
      setShowConfirmDialog({ show: false, userId: "", userName: "", action: "deactivate" });
    }
  };

  // Update user role
  const handleRoleUpdate = async (userId: string, newRole: string) => {
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole })
      });
      if (response.ok) {
        fetchUsers(searchTerm);
        addToast("success", "User role updated successfully");
      } else {
        const data = await response.json();
        addToast("error", data.error || "Failed to update user role");
      }
    } catch (error) {
      addToast("error", "Failed to update user role");
    }
  };

  // Check if user can be deactivated
  const canDeactivateUser = (user: User) => {
    if (user.id === currentUser.id) return false; // Can't deactivate self
    if (currentUser.role === "super_admin") return true;
    if (currentUser.role === "school_admin" && user.school_id === currentUser.school_id) return true;
    return false;
  };

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <>
      {[...Array(5)].map((_, i) => (
        <tr key={i} className="animate-pulse">
          <td className="px-6 py-4 whitespace-nowrap">
            <div className="h-4 bg-gray-200 rounded w-32"></div>
          </td>
          <td className="px-6 py-4 whitespace-nowrap">
            <div className="h-4 bg-gray-200 rounded w-48"></div>
          </td>
          <td className="px-6 py-4 whitespace-nowrap">
            <div className="h-6 bg-gray-200 rounded w-24"></div>
          </td>
          <td className="px-6 py-4 whitespace-nowrap">
            <div className="h-6 bg-gray-200 rounded-full w-16"></div>
          </td>
          <td className="px-6 py-4 whitespace-nowrap">
            <div className="h-4 bg-gray-200 rounded w-20"></div>
          </td>
        </tr>
      ))}
    </>
  );

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">User Management</h1>
          <button
            disabled
            className="bg-gray-400 text-white px-4 py-2 rounded cursor-not-allowed"
          >
            Add User
          </button>
        </div>

        <div className="mb-6 flex gap-4">
          <div className="flex-1 px-3 py-2 border rounded bg-gray-100 animate-pulse h-10"></div>
          <div className="px-3 py-2 border rounded bg-gray-100 animate-pulse h-10 w-32"></div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <LoadingSkeleton />
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">User Management</h1>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add User
        </button>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex gap-4">
        <input
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="flex-1 px-3 py-2 border rounded"
        />
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-3 py-2 border rounded"
        >
          <option value="">All Roles</option>
          <option value="school_admin">School Admin</option>
          <option value="editor">Editor</option>
          {currentUser.role === "super_admin" && (
            <option value="super_admin">Super Admin</option>
          )}
        </select>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleUpdate(user.id, e.target.value)}
                    className="text-sm border border-gray-300 rounded px-2 py-1"
                    disabled={currentUser.role !== "super_admin" && user.role === "super_admin"}
                  >
                    <option value="editor">Editor</option>
                    <option value="school_admin">School Admin</option>
                    {currentUser.role === "super_admin" && (
                      <option value="super_admin">Super Admin</option>
                    )}
                  </select>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    user.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {user.is_active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap space-x-2">
                  <button
                    onClick={() => openEditModal(user)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Edit
                  </button>
                  {canDeactivateUser(user) && (
                    <button
                      onClick={() => confirmToggleActive(user)}
                      className={`text-sm ${
                        user.is_active 
                          ? 'text-red-600 hover:text-red-800' 
                          : 'text-green-600 hover:text-green-800'
                      }`}
                    >
                      {user.is_active ? 'Deactivate' : 'Reactivate'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.length === 0 && !loading && (
        <div className="text-center py-8 text-gray-500">
          {searchTerm ? "No users found for your search" : "No users yet. Click Add User to get started."}
        </div>
      )}

      {/* Create User Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Create New User</h2>
            <form onSubmit={handleCreateUser}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    required
                    value={createForm.name}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={createForm.email}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    value={createForm.password}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <select
                    value={createForm.role}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, role: e.target.value as "super_admin" | "school_admin" | "editor" }))}
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="editor">Editor</option>
                    <option value="school_admin">School Admin</option>
                    {currentUser.role === "super_admin" && (
                      <option value="super_admin">Super Admin</option>
                    )}
                  </select>
                </div>
                {currentUser.role === "super_admin" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">School</label>
                    <select
                      value={createForm.school_id}
                      onChange={(e) => setCreateForm(prev => ({ ...prev, school_id: e.target.value }))}
                      className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {schools.map(school => (
                        <option key={school.id} value={school.id}>{school.name}</option>
                      ))}
                    </select>
                  </div>
                )}
                {createError && (
                  <div className="text-red-600 text-sm">{createError}</div>
                )}
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateForm(false);
                    setCreateError("");
                    setCreateForm({
                      name: "",
                      email: "",
                      password: "",
                      role: "editor",
                      school_id: currentUser.school_id,
                    });
                  }}
                  className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit User</h2>
            <form onSubmit={handleEditUser}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    required
                    value={editForm.name}
                    onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={editForm.email}
                    onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <select
                    value={editForm.role}
                    onChange={(e) => setEditForm(prev => ({ ...prev, role: e.target.value as "super_admin" | "school_admin" | "editor" }))}
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="editor">Editor</option>
                    <option value="school_admin">School Admin</option>
                    {currentUser.role === "super_admin" && (
                      <option value="super_admin">Super Admin</option>
                    )}
                  </select>
                </div>
                {currentUser.role === "super_admin" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">School</label>
                    <select
                      value={editForm.school_id}
                      onChange={(e) => setEditForm(prev => ({ ...prev, school_id: e.target.value }))}
                      className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {schools.map(school => (
                        <option key={school.id} value={school.id}>{school.name}</option>
                      ))}
                    </select>
                  </div>
                )}
                {editError && (
                  <div className="text-red-600 text-sm">{editError}</div>
                )}
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setEditingUser(null);
                    setEditError("");
                  }}
                  className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Update User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Dialog */}
      {showConfirmDialog.show && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Confirm Action</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to {showConfirmDialog.action} user "{showConfirmDialog.userName}"?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowConfirmDialog({ show: false, userId: "", userName: "", action: "deactivate" })}
                className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleToggleActive}
                className={`px-4 py-2 text-white rounded ${
                  showConfirmDialog.action === "deactivate" 
                    ? "bg-red-600 hover:bg-red-700" 
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {showConfirmDialog.action === "deactivate" ? "Deactivate" : "Reactivate"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`px-4 py-3 rounded-lg shadow-lg flex items-center justify-between min-w-80 ${
              toast.type === "success" 
                ? "bg-green-500 text-white" 
                : "bg-red-500 text-white"
            }`}
          >
            <span>{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-4 text-white hover:text-gray-200"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
