import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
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
