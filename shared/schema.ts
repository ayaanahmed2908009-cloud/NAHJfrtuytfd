import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, customType, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  role: text("role").notNull(),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactSchema = createInsertSchema(contacts).pick({
  name: true,
  email: true,
  role: true,
  message: true,
});

export type InsertContact = z.infer<typeof insertContactSchema>;
export type Contact = typeof contacts.$inferSelect;

export const publications = pgTable("publications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  titleAr: text("title_ar").notNull(),
  titleEn: text("title_en").notNull(),
  descriptionAr: text("description_ar"),
  descriptionEn: text("description_en"),
  date: text("date").notNull(),
  link: text("link").notNull(),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPublicationSchema = createInsertSchema(publications).pick({
  titleAr: true,
  titleEn: true,
  descriptionAr: true,
  descriptionEn: true,
  date: true,
  link: true,
  imageUrl: true,
});

export type InsertPublication = z.infer<typeof insertPublicationSchema>;
export type Publication = typeof publications.$inferSelect;

export const memberApplications = pgTable("member_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  age: text("age").notNull(),
  city: text("city").notNull(),
  team: text("team").notNull(),
  attendedEvents: text("attended_events").notNull(),
  whichEvents: text("which_events"),
  whyJoin: text("why_join"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMemberApplicationSchema = createInsertSchema(memberApplications).pick({
  fullName: true,
  email: true,
  phone: true,
  age: true,
  city: true,
  team: true,
  attendedEvents: true,
  whichEvents: true,
  whyJoin: true,
});

export type InsertMemberApplication = z.infer<typeof insertMemberApplicationSchema>;
export type MemberApplication = typeof memberApplications.$inferSelect;

export const activities = pgTable("activities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  programId: text("program_id").notNull(),
  titleAr: text("title_ar").notNull(),
  titleEn: text("title_en").notNull(),
  descriptionAr: text("description_ar"),
  descriptionEn: text("description_en"),
  eventDate: text("event_date").notNull(),
  locationAr: text("location_ar"),
  locationEn: text("location_en"),
  spotsTotal: integer("spots_total"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertActivitySchema = createInsertSchema(activities).pick({
  programId: true,
  titleAr: true,
  titleEn: true,
  descriptionAr: true,
  descriptionEn: true,
  eventDate: true,
  locationAr: true,
  locationEn: true,
  spotsTotal: true,
});

export type InsertActivity = z.infer<typeof insertActivitySchema>;
export type Activity = typeof activities.$inferSelect;

export const activityRegistrations = pgTable("activity_registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  activityId: varchar("activity_id").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertActivityRegistrationSchema = createInsertSchema(activityRegistrations).pick({
  activityId: true,
  name: true,
  email: true,
  phone: true,
});

export type InsertActivityRegistration = z.infer<typeof insertActivityRegistrationSchema>;
export type ActivityRegistration = typeof activityRegistrations.$inferSelect;

// ── Sessions (talks / events) ─────────────────────────────────
export const sessions = pgTable("sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  programId: text("program_id").notNull().default("resala"),
  titleAr: text("title_ar").notNull(),
  titleEn: text("title_en").notNull(),
  speakerNameAr: text("speaker_name_ar"),
  speakerNameEn: text("speaker_name_en"),
  speakerTitleAr: text("speaker_title_ar"),
  speakerTitleEn: text("speaker_title_en"),
  descriptionAr: text("description_ar"),
  descriptionEn: text("description_en"),
  // YYYY-MM-DD and HH:MM, Riyadh local time
  sessionDate: text("session_date").notNull(),
  startTime: text("start_time").notNull(),
  endTime: text("end_time").notNull(),
  locationAr: text("location_ar"),
  locationEn: text("location_en"),
  capacity: integer("capacity"),
  registrationOpen: boolean("registration_open").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

const timeRe = /^\d{2}:\d{2}$/;
export const insertSessionSchema = createInsertSchema(sessions, {
  titleAr: (s) => s.min(1),
  titleEn: (s) => s.min(1),
  sessionDate: (s) => s.regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: (s) => s.regex(timeRe),
  endTime: (s) => s.regex(timeRe),
}).omit({ id: true, createdAt: true });

export type InsertSession = z.infer<typeof insertSessionSchema>;
export type Session = typeof sessions.$inferSelect;
export type PublicSession = Session & {
  registeredCount: number;
  spotsLeft: number | null;
  isPast: boolean;
  mediaCount: number;
};

export const sessionRegistrations = pgTable("session_registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").notNull(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [uniqueIndex("session_registrations_session_email_idx").on(t.sessionId, t.email)]);

export const insertSessionRegistrationSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(200),
  phone: z.string().trim().min(7).max(30),
});

export type InsertSessionRegistration = z.infer<typeof insertSessionRegistrationSchema>;
export type SessionRegistration = typeof sessionRegistrations.$inferSelect;

const bytea = customType<{ data: Buffer }>({ dataType: () => "bytea" });

// Photos for the media gallery. Uploaded images are stored in the database so
// they survive redeploys; `externalUrl` is used for photos/videos hosted elsewhere.
export const sessionMedia = pgTable("session_media", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").notNull(),
  kind: text("kind").notNull().default("image"), // "image" | "video"
  mimeType: text("mime_type"),
  data: bytea("data"),
  externalUrl: text("external_url"),
  captionAr: text("caption_ar"),
  captionEn: text("caption_en"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type SessionMediaRow = typeof sessionMedia.$inferSelect;
export type SessionMediaItem = {
  id: string;
  sessionId: string;
  kind: string;
  url: string;
  captionAr: string | null;
  captionEn: string | null;
  createdAt: Date | null;
};
