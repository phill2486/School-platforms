/**
 * Migration: 002_seed_schools
 * 
 * Seeds the database with all 30 schools from the static schools.ts file.
 * This migration:
 * 1. Reads data from data/schools.ts
 * 2. Inserts schools into the schools table
 * 3. Inserts programs, events, and gallery data
 * 4. Inserts theme reference data
 * 
 * Usage:
 *   npx ts-node lib/db/migrations/002_seed_schools.ts
 * 
 * Note: Run 001_initial_schema.ts first to create tables
 */

import { getPool } from "../connection";
import { schools } from "../../../data/schools";

async function seedThemes() {
  const pool = await getPool();

  const themes = [
    {
      id: "theme1",
      name: "Blue Theme",
      type: "all",
      description: "Professional blue color scheme",
    },
    {
      id: "theme2",
      name: "Green Theme",
      type: "all",
      description: "Fresh green color scheme",
    },
    {
      id: "theme3",
      name: "Purple Theme",
      type: "all",
      description: "Creative purple color scheme",
    },
    {
      id: "theme4",
      name: "Red Theme",
      type: "all",
      description: "Energetic red color scheme",
    },
    {
      id: "theme5",
      name: "Orange Theme",
      type: "all",
      description: "Warm orange color scheme",
    },
  ];

  for (const theme of themes) {
    const sql = `
      INSERT IGNORE INTO themes (id, name, type, description)
      VALUES (?, ?, ?, ?)
    `;
    await pool.execute(sql, [theme.id, theme.name, "all", theme.description]);
  }

  console.log("✓ Seeded themes");
}

async function seedSchools() {
  const pool = await getPool();

  let schoolCount = 0;
  let programCount = 0;
  let eventCount = 0;
  let galleryCount = 0;

  for (const [schoolId, schoolData] of Object.entries(schools)) {
    // Insert school
    const schoolSql = `
      INSERT IGNORE INTO schools (
        id, name, type, city, theme_id, tagline, about,
        primary_color, secondary_color, logo, hero_image,
        email, phone, address
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await pool.execute(schoolSql, [
      schoolData.id,
      schoolData.name,
      schoolData.type,
      schoolData.city,
      schoolData.theme,
      schoolData.tagline,
      schoolData.about,
      schoolData.primaryColor,
      schoolData.secondaryColor,
      schoolData.logo,
      schoolData.heroImage,
      schoolData.contact.email,
      schoolData.contact.phone,
      schoolData.contact.address,
    ]);

    schoolCount++;

    // Insert programs
    for (let i = 0; i < schoolData.programs.length; i++) {
      const program = schoolData.programs[i];
      const programId = `${schoolId}_program_${i + 1}`;

      const programSql = `
        INSERT IGNORE INTO programs (
          id, school_id, title, description, \`order\`
        ) VALUES (?, ?, ?, ?, ?)
      `;

      await pool.execute(programSql, [
        programId,
        schoolData.id,
        program.title,
        program.description,
        i + 1,
      ]);

      programCount++;
    }

    // Insert events
    for (let i = 0; i < schoolData.events.length; i++) {
      const event = schoolData.events[i];
      const eventId = `${schoolId}_event_${i + 1}`;

      const eventSql = `
        INSERT IGNORE INTO events (
          id, school_id, title, description, \`date\`, \`order\`
        ) VALUES (?, ?, ?, ?, ?, ?)
      `;

      await pool.execute(eventSql, [
        eventId,
        schoolData.id,
        event.title,
        event.description,
        event.date,
        i + 1,
      ]);

      eventCount++;
    }

    // Insert gallery
    const galleryId = `${schoolId}_gallery`;
    const images = schoolData.gallery.map((g) => g.url);
    const captions = schoolData.gallery.map((g) => g.caption);

    const gallerySql = `
      INSERT IGNORE INTO gallery (
        id, school_id, title, images, captions, \`order\`
      ) VALUES (?, ?, ?, ?, ?, ?)
    `;

    await pool.execute(gallerySql, [
      galleryId,
      schoolData.id,
      `${schoolData.name} Gallery`,
      JSON.stringify(images),
      JSON.stringify(captions),
      1,
    ]);

    galleryCount++;
  }

  console.log(`✓ Seeded ${schoolCount} schools`);
  console.log(`✓ Seeded ${programCount} programs`);
  console.log(`✓ Seeded ${eventCount} events`);
  console.log(`✓ Seeded ${galleryCount} galleries`);
}

async function runMigration() {
  try {
    console.log("🔄 Running migration: 002_seed_schools");
    console.log("Seeding database with static school data...\n");

    await seedThemes();
    await seedSchools();

    console.log("\n✓ Migration completed successfully");
    console.log("Database now contains all 30 schools with their data");
    process.exit(0);
  } catch (error) {
    console.error("✗ Migration failed:", error);
    process.exit(1);
  }
}

runMigration();
