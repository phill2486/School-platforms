/**
 * NextAuth.js Configuration
 * 
 * Configures authentication with:
 * - Credentials provider for email/password authentication
 * - JWT sessions for stateless authentication
 * - Integration with existing UserRepository
 * - Custom callbacks for role and school context
 * 
 * Requirements: 2.1, 2.3, 2.4, 2.5
 */

import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { UserRepository } from '../db/repositories';
import { verifyPassword } from './password';

/**
 * NextAuth.js configuration options
 */
export const authOptions: NextAuthOptions = {
  // Use JWT sessions (not database sessions) to avoid adapter conflicts
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours
  },

  // Authentication providers
  providers: [
    CredentialsProvider({
      id: 'credentials',
      name: 'Email and Password',
      credentials: {
        email: { 
          label: 'Email', 
          type: 'email',
          placeholder: 'admin@example.com'
        },
        password: { 
          label: 'Password', 
          type: 'password' 
        }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required');
        }

        try {
          // Use existing UserRepository to get users by email
          const users = await UserRepository.getAllByEmail(credentials.email);
          
          // Check each user (in case of multiple schools with same email)
          for (const user of users) {
            if (!user.is_active) {
              continue; // Skip inactive users
            }

            // Verify password
            const isValidPassword = await verifyPassword(
              credentials.password,
              user.password_hash
            );

            if (isValidPassword) {
              // Return user object for JWT (password_hash excluded)
              return {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
                school_id: user.school_id,
              };
            }
          }

          // No valid user found - return generic error to prevent user enumeration
          throw new Error('Invalid email or password');
        } catch (error) {
          console.error('Authentication error:', error);
          throw new Error('Invalid email or password');
        }
      }
    })
  ],

  // Custom pages
  pages: {
    signIn: '/admin/login',
    error: '/admin/error',
  },

  // Callbacks for customizing JWT and session data
  callbacks: {
    /**
     * JWT callback - called when JWT is created, updated, or accessed
     * Add custom fields to the JWT token
     */
    async jwt({ token, user }) {
      // If user is provided (during sign in), add role and school_id to token
      if (user) {
        token.role = user.role;
        token.school_id = user.school_id;
      }
      return token;
    },

    /**
     * Session callback - called when session is checked
     * Add custom fields to the session object from the JWT token
     */
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.sub!;
        session.user.role = token.role as string;
        session.user.school_id = token.school_id as string;
      }
      return session;
    }
  },

  // Enable debug messages in development
  debug: process.env.NODE_ENV === 'development',

  // Secret for JWT signing and encryption
  secret: process.env.NEXTAUTH_SECRET,
};
