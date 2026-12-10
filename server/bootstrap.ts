import { pool } from "./db";
import { storage } from "./storage";

// Make sure the session tables exist even if `npm run db:push` was not run
// against this database (e.g. the production database), then seed the first
// session so the page is never empty on a fresh install.
export async function bootstrapSessions() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS sessions (
      id varchar PRIMARY KEY DEFAULT gen_random_uuid(),
      program_id text NOT NULL DEFAULT 'resala',
      title_ar text NOT NULL,
      title_en text NOT NULL,
      speaker_name_ar text,
      speaker_name_en text,
      speaker_title_ar text,
      speaker_title_en text,
      description_ar text,
      description_en text,
      session_date text NOT NULL,
      start_time text NOT NULL,
      end_time text NOT NULL,
      location_ar text,
      location_en text,
      capacity integer,
      registration_open boolean NOT NULL DEFAULT true,
      created_at timestamp DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS session_registrations (
      id varchar PRIMARY KEY DEFAULT gen_random_uuid(),
      session_id varchar NOT NULL,
      full_name text NOT NULL,
      email text NOT NULL,
      phone text NOT NULL,
      created_at timestamp DEFAULT now()
    );
    CREATE UNIQUE INDEX IF NOT EXISTS session_registrations_session_email_idx
      ON session_registrations (session_id, email);
    CREATE TABLE IF NOT EXISTS session_media (
      id varchar PRIMARY KEY DEFAULT gen_random_uuid(),
      session_id varchar NOT NULL,
      kind text NOT NULL DEFAULT 'image',
      mime_type text,
      data bytea,
      external_url text,
      caption_ar text,
      caption_en text,
      created_at timestamp DEFAULT now()
    );
  `);

  const existing = await storage.getSessions();
  if (existing.length === 0) {
    await storage.createSession({
      programId: "resala",
      titleAr: "الثقافة: صناعة الهوية وخلق الفرص",
      titleEn: "Culture: Shaping Identity and Creating Opportunities",
      speakerNameAr: "البراء العوهلي",
      speakerNameEn: "Albara AlAuhali",
      speakerTitleAr: "وكيل وزارة الثقافة للاستراتيجيات والسياسات الثقافية",
      speakerTitleEn: "Deputy Minister of Cultural Strategies and Policies, Ministry of Culture",
      descriptionAr: "الجلسة الأولى من برنامج رسالة: حوار حول دور الثقافة في تشكيل الهوية الوطنية وما تفتحه من فرص للشباب.",
      descriptionEn: "The first Resala session: a conversation on how culture shapes national identity and the opportunities it opens for young people.",
      sessionDate: "2026-12-12",
      startTime: "18:00",
      endTime: "20:00",
      locationAr: "مسك",
      locationEn: "Misk",
      capacity: null,
      registrationOpen: true,
    });
    console.log("[bootstrap] seeded first session");
  }
}
