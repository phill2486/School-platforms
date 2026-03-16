/**
 * Input Sanitization Service
 * 
 * Provides HTML sanitization for user input.
 * Sanitizes all string fields in objects while preserving structure.
 */

/**
 * Basic HTML sanitization function
 * Removes HTML tags and decodes HTML entities
 * 
 * @param input - The string to sanitize
 * @returns Sanitized string with HTML removed
 */
function basicSanitize(input: string): string {
  if (typeof input !== "string") {
    return input;
  }
  
  // Remove HTML tags
  let sanitized = input.replace(/<[^>]*>/g, "");
  
  // Decode common HTML entities
  const entityMap: Record<string, string> = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#x27;": "'",
    "&#x2F;": "/",
    "&#x60;": "`",
    "&#x3D;": "=",
  };
  
  sanitized = sanitized.replace(/&[#\w]+;/g, (entity) => {
    return entityMap[entity] || entity;
  });
  
  // Remove potential script content
  sanitized = sanitized.replace(/javascript:/gi, "");
  sanitized = sanitized.replace(/on\w+\s*=/gi, "");
  
  return sanitized.trim();
}

/**
 * Sanitize a single string value
 * 
 * @param value - The string to sanitize
 * @returns Sanitized string with HTML removed
 */
export function sanitizeString(value: string): string {
  if (typeof value !== "string") {
    return value;
  }
  
  return basicSanitize(value);
}

/**
 * Recursively sanitize all string fields in an object
 * 
 * @param obj - The object to sanitize
 * @returns New object with all string fields sanitized
 */
export function sanitizeObject<T extends Record<string, any>>(obj: T): T {
  if (obj === null || obj === undefined) {
    return obj;
  }
  
  // Handle arrays
  if (Array.isArray(obj)) {
    return obj.map(item => {
      if (typeof item === "string") {
        return sanitizeString(item);
      } else if (typeof item === "object" && item !== null) {
        return sanitizeObject(item);
      }
      return item;
    }) as unknown as T;
  }
  
  // Handle objects
  if (typeof obj === "object") {
    const sanitized = {} as T;
    
    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === "string") {
        // Sanitize string values
        sanitized[key as keyof T] = sanitizeString(value) as T[keyof T];
      } else if (typeof value === "object" && value !== null) {
        // Recursively sanitize nested objects and arrays
        sanitized[key as keyof T] = sanitizeObject(value) as T[keyof T];
      } else {
        // Keep non-string, non-object values as-is (numbers, booleans, etc.)
        sanitized[key as keyof T] = value;
      }
    }
    
    return sanitized;
  }
  
  // Return primitive values as-is
  return obj;
}

/**
 * Sanitize multiple objects
 * 
 * @param objects - Array of objects to sanitize
 * @returns Array of sanitized objects
 */
export function sanitizeObjects<T extends Record<string, any>>(objects: T[]): T[] {
  return objects.map(obj => sanitizeObject(obj));
}

/**
 * Middleware function to sanitize request body
 * Use this in API routes to automatically sanitize incoming data
 * 
 * @param body - Request body object
 * @returns Sanitized request body
 */
export function sanitizeRequestBody<T extends Record<string, any>>(body: T): T {
  return sanitizeObject(body);
}