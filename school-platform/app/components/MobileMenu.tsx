"use client";

import { useState } from "react";
import Link from "next/link";

interface MobileMenuProps {
  school: any;
  links: Array<{ href: string; label: string }>;
  textColor?: string;
  hoverColor?: string;
}

/**
 * Reusable Mobile Menu Component
 * 
 * Features:
 * - Hamburger icon with animation
 * - Slide-in menu from right
 * - Backdrop overlay
 * - Touch-friendly links
 * - Customizable colors per theme
 * 
 * Usage:
 * <MobileMenu 
 *   school={school} 
 *   links={[
 *     { href: `/${school.id}`, label: 'Home' },
 *     { href: `/${school.id}/about`, label: 'About' },
 *   ]}
 *   textColor="text-gray-700"
 *   hoverColor="hover:text-blue-600"
 * />
 */
export default function MobileMenu({ 
  school, 
  links, 
  textColor = "text-gray-700",
  hoverColor = "hover:text-blue-600" 
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={toggleMenu}
        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <div className="w-6 h-5 flex flex-col justify-between">
          <span 
            className={`block h-0.5 w-full bg-gray-700 transition-all duration-300 ${
              isOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span 
            className={`block h-0.5 w-full bg-gray-700 transition-all duration-300 ${
              isOpen ? 'opacity-0' : ''
            }`}
          />
          <span 
            className={`block h-0.5 w-full bg-gray-700 transition-all duration-300 ${
              isOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </div>
      </button>

      {/* Backdrop Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden animate-fade-in"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Menu Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg"
                style={{ backgroundColor: school.primary_color }}
              >
                {school.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">{school.name}</h2>
                <p className="text-sm text-gray-500">{school.city}</p>
              </div>
            </div>
            <button
              onClick={closeMenu}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Menu Links */}
        <nav className="p-6">
          <ul className="space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className={`block px-4 py-3 rounded-lg ${textColor} ${hoverColor} font-medium transition-colors text-lg`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Menu Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 bg-gray-50">
          <p className="text-sm text-gray-600 text-center">
            {school.tagline}
          </p>
        </div>
      </div>
    </>
  );
}
