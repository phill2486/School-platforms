/**
 * NextAuth.js Type Extensions
 * 
 * Extends NextAuth types to include custom fields:
 * - role: User role (super_admin, school_admin, editor)
 * - school_id: Associated school ID
 */

import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  /**
   * Extended User interface
   */
  interface User {
    id: string;
    email: string;
    name: string;
    role: 'super_admin' | 'school_admin' | 'editor';
    school_id: string;
  }

  /**
   * Extended Session interface
   */
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: string;
      school_id: string;
    };
  }
}

declare module 'next-auth/jwt' {
  /**
   * Extended JWT interface
   */
  interface JWT {
    id: string;
    role: string;
    school_id: string;
  }
}
