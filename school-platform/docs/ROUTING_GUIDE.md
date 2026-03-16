# Routing Guide: School Platform

## Routing Architecture
- Homepage (`/`): Lists all schools by type
- School Home (`/{schoolId}`): Navbar, Hero, About, Programs, Footer
- Example: `/nursery1`
- Subpages: `/about`, `/programs`, `/events`, `/gallery`, `/contact`

## Parallel Routes Fix
- Duplicate route definitions caused build errors
- Solution: Deleted `app/admin/`, kept `app/(admin)/admin/`
- Recreated essential admin components and pages
- Updated import paths and layout references

## New File Structure
- Dashboard, Programs, Events, Gallery, Admissions, Settings, Login
- Role-based menu and navigation

---

This guide combines routing architecture and resolved issues for clear reference.