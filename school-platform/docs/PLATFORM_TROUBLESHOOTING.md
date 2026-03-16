# Platform Troubleshooting & Performance Guide

## Windows Performance Fixes
- Turbo mode enabled for faster builds
- Memory optimization scripts for large projects
- Native Windows batch and PowerShell scripts
- Clean cache: `npm run clean`
- Analyze bundle: `npm run build:analyze`
- Fast production build: `npm run build:fast`

## Turbo Mode Troubleshooting
- Clean Turbo cache: `npm run clean:turbo`
- Use safe mode if cache issues: `npm run dev:safe`
- Port conflict resolved by Next.js auto-switch
- Middleware export format updated for Next.js 16

## Recommended Commands
- `npm run dev:fast` (Turbo mode)
- `npm run dev:fast:memory` (Memory optimization)
- `npm run dev:fast:win` (Windows batch)
- `npm run dev:fast:ps` (PowerShell)
- `npm run dev:safe` (Safe mode)
- `npm run dev:safe:memory` (Safe mode with memory boost)

## Troubleshooting Steps
1. Clean cache if Turbo mode fails
2. Use safe mode for guaranteed builds
3. Boost memory for large projects

---

This guide consolidates all platform-specific troubleshooting and performance tips for easy reference.