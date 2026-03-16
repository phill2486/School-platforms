/**
 * Events Manager Component
 * 
 * Handles event management with create, edit, and delete functionality
 */

"use client";

import { useState } from "react";
import { Event } from "@/lib/db/validation";
import EventForm from "./EventForm";

interface EventsManagerProps {
  events: Event[];
  schoolId: string;
}

export default function EventsManager({ events: initialEvents, schoolId }: EventsManagerProps) {
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [message, setMessage] = useState("");

  const handleEventSaved = (savedEvent: Event) => {
    if (editingEvent) {
      // Update existing event
      setEvents(events.map(e => e.id === savedEvent.id ? savedEvent : e));
      setMessage("Event updated successfully!");
    } else {
      // Add new event
      setEvents([...events, savedEvent]);
      setMessage("Event created successfully!");
    }
    
    setShowForm(false);
    setEditingEvent(null);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleDeleteEvent = async (eventId: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return;

    try {
      const response = await fetch(`/api/admin/events/${eventId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setEvents(events.filter(e => e.id !== eventId));
        setMessage("Event deleted successfully!");
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Failed to delete event");
      }
    } catch (error) {
      setMessage("Failed to delete event");
    }
  };

  const handleEditEvent = (event: Event) => {
    setEditingEvent(event);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingEvent(null);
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

      {/* Add Event Button */}
      {!showForm && (
        <div className="flex justify-end">
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
          >
            Add Event
          </button>
        </div>
      )}

      {/* Event Form */}
      {showForm && (
        <EventForm
          event={editingEvent}
          schoolId={schoolId}
          onSave={handleEventSaved}
          onCancel={handleCancelForm}
        />
      )}

      {/* Events List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            All Events ({events.length})
          </h3>
        </div>
        
        {events.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <p>No events created yet. Add your first event to get started.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {events.map((event) => (
              <div key={event.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="text-lg font-medium text-gray-900">{event.title}</h4>
                    <p className="text-gray-600 mt-1">{event.description}</p>
                    <div className="flex items-center mt-2 space-x-4">
                      <span className="text-sm text-gray-500">Date: {event.date}</span>
                      {event.image && (
                        <span className="text-sm text-gray-500">📷 Has image</span>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => handleEditEvent(event)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteEvent(event.id)}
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
