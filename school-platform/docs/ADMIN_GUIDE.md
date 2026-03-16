# Admin Guide: Super Admin Setup & Access

## Setup Instructions
- TypeScript module issues fixed
- .env file created with database configuration
- ts-node installed as dev dependency
- Environment variables set: DATABASE_URL, NEXTAUTH_SECRET

## Creating Super Admin
- Use npm script: `npm run create-super-admin`
- Use JavaScript version: `node scripts/create-super-admin-simple.js`
- Use environment variables: `EMAIL=... PASSWORD=... NAME=... npm run create-super-admin`

## Database Configuration
- Update DATABASE_URL in .env with actual credentials

## Access Guide
- Step-by-step instructions for super admin dashboard
- Prerequisites: database, migrations, NextAuth.js env vars, Node.js/npm
- Features: cross-school access, manage all schools

## Troubleshooting & Security
- Common issues and solutions
- Security considerations for super admin

---

This guide combines setup and access instructions for super admin and admin features.