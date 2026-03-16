/**
 * CSRF Provider Component
 * 
 * Provides CSRF token to all child components and automatically
 * injects the token into all mutating HTTP requests.
 */

"use client";

import { createContext, useContext, useEffect } from "react";

interface CSRFContextType {
  token: string;
}

const CSRFContext = createContext<CSRFContextType | null>(null);

interface CSRFProviderProps {
  token: string;
  children: React.ReactNode;
}

export default function CSRFProvider({ token, children }: CSRFProviderProps) {
  useEffect(() => {
    // Override the global fetch function to automatically include CSRF token
    const originalFetch = window.fetch;
    
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const method = init?.method?.toUpperCase() || "GET";
      
      // Add CSRF token to mutating requests
      if (["POST", "PATCH", "PUT", "DELETE"].includes(method)) {
        const headers = new Headers(init?.headers);
        headers.set("x-csrf-token", token);
        
        init = {
          ...init,
          headers,
        };
      }
      
      return originalFetch(input, init);
    };
    
    // Cleanup: restore original fetch when component unmounts
    return () => {
      window.fetch = originalFetch;
    };
  }, [token]);

  return (
    <CSRFContext.Provider value={{ token }}>
      {children}
    </CSRFContext.Provider>
  );
}

/**
 * Hook to access CSRF token in components
 */
export function useCSRF(): CSRFContextType {
  const context = useContext(CSRFContext);
  if (!context) {
    throw new Error("useCSRF must be used within a CSRFProvider");
  }
  return context;
}
