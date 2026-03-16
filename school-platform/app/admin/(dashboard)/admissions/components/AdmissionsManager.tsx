/**
 * Admissions Manager Component
 * 
 * Handles admission inquiries and application management
 */

"use client";

import { useState } from "react";
import { Contact } from "@/lib/db/validation";

interface AdmissionsManagerProps {
  contacts: Contact[];
  schoolId: string;
}

export default function AdmissionsManager({ contacts: initialContacts, schoolId }: AdmissionsManagerProps) {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [filter, setFilter] = useState<"all" | "new" | "read" | "replied">("all");
  const [message, setMessage] = useState("");

  const filteredContacts = contacts.filter(contact => 
    filter === "all" || contact.status === filter
  );

  const handleStatusChange = async (contactId: string, newStatus: "new" | "read" | "replied") => {
    try {
      const response = await fetch(`/api/admin/contacts/${contactId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        setContacts(contacts.map(c => 
          c.id === contactId ? { ...c, status: newStatus } : c
        ));
        setMessage("Status updated successfully!");
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Failed to update status");
      }
    } catch (error) {
      setMessage("Failed to update status");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new": return "bg-blue-100 text-blue-800";
      case "read": return "bg-yellow-100 text-yellow-800";
      case "replied": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (date: string | Date | undefined) => {
    if (!date) {
      return "N/A";
    }
    
    let dateObj: Date;
    if (date instanceof Date) {
      dateObj = date;
    } else {
      dateObj = new Date(date);
    }
    
    return dateObj.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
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

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Total Inquiries</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">{contacts.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">New</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {contacts.filter(c => c.status === "new").length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Read</h3>
          <p className="text-3xl font-bold text-yellow-600 mt-2">
            {contacts.filter(c => c.status === "read").length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Replied</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {contacts.filter(c => c.status === "replied").length}
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white shadow rounded-lg">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { key: "all", label: "All Inquiries" },
              { key: "new", label: "New" },
              { key: "read", label: "Read" },
              { key: "replied", label: "Replied" }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  filter === tab.key
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        {/* Inquiries List */}
        {filteredContacts.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <p>No inquiries found for the selected filter.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredContacts.map((contact) => (
              <div key={contact.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="text-lg font-medium text-gray-900">{contact.name}</h4>
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(contact.status)}`}>
                        {contact.status}
                      </span>
                    </div>
                    <div className="mt-1 space-y-1">
                      <p className="text-sm text-gray-600">📧 {contact.email}</p>
                      {contact.phone && (
                        <p className="text-sm text-gray-600">📞 {contact.phone}</p>
                      )}
                      <p className="text-sm text-gray-500">📅 {formatDate(contact.created_at)}</p>
                    </div>
                    <div className="mt-3">
                      <p className="text-gray-700">{contact.message}</p>
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2 ml-4">
                    <select
                      value={contact.status}
                      onChange={(e) => handleStatusChange(contact.id, e.target.value as any)}
                      className="text-sm border border-gray-300 rounded-md px-2 py-1"
                    >
                      <option value="new">New</option>
                      <option value="read">Read</option>
                      <option value="replied">Replied</option>
                    </select>
                    <a
                      href={`mailto:${contact.email}?subject=Re: Admission Inquiry&body=Dear ${contact.name},%0D%0A%0D%0AThank you for your inquiry about our school.%0D%0A%0D%0ABest regards,%0D%0AAdmissions Team`}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium text-center"
                    >
                      Reply via Email
                    </a>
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
