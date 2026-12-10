import { db } from "./db";
import {
  users, contacts, publications, memberApplications, activities, activityRegistrations,
  sessions, sessionRegistrations, sessionMedia,
  type Session, type InsertSession,
  type SessionRegistration, type InsertSessionRegistration,
  type SessionMediaRow,
  type User, type InsertUser,
  type Contact, type InsertContact,
  type Publication, type InsertPublication,
  type MemberApplication, type InsertMemberApplication,
  type Activity, type InsertActivity,
  type ActivityRegistration, type InsertActivityRegistration,
} from "@shared/schema";
import { eq, desc, asc, and, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  getPublications(): Promise<Publication[]>;
  createPublication(publication: InsertPublication): Promise<Publication>;
  deletePublication(id: string): Promise<void>;
  createMemberApplication(data: InsertMemberApplication): Promise<MemberApplication>;
  getMemberApplications(): Promise<MemberApplication[]>;
  getActivities(programId?: string): Promise<Activity[]>;
  createActivity(data: InsertActivity): Promise<Activity>;
  deleteActivity(id: string): Promise<void>;
  getActivityRegistrations(activityId?: string): Promise<ActivityRegistration[]>;
  createActivityRegistration(data: InsertActivityRegistration): Promise<ActivityRegistration>;

  getSessions(): Promise<Session[]>;
  getSession(id: string): Promise<Session | undefined>;
  createSession(data: InsertSession): Promise<Session>;
  updateSession(id: string, data: Partial<InsertSession>): Promise<Session | undefined>;
  deleteSession(id: string): Promise<void>;
  getRegistrationCounts(): Promise<Record<string, number>>;
  getMediaCounts(): Promise<Record<string, number>>;
  getSessionRegistrations(sessionId: string): Promise<SessionRegistration[]>;
  findSessionRegistration(sessionId: string, email: string): Promise<SessionRegistration | undefined>;
  createSessionRegistration(sessionId: string, data: InsertSessionRegistration): Promise<SessionRegistration>;
  deleteSessionRegistration(id: string): Promise<void>;
  getSessionMedia(sessionId: string): Promise<Omit<SessionMediaRow, "data">[]>;
  getMediaFile(id: string): Promise<SessionMediaRow | undefined>;
  createSessionMedia(data: Omit<SessionMediaRow, "id" | "createdAt">): Promise<Omit<SessionMediaRow, "data">>;
  deleteSessionMedia(id: string): Promise<void>;
}

const mediaColumns = {
  id: sessionMedia.id,
  sessionId: sessionMedia.sessionId,
  kind: sessionMedia.kind,
  mimeType: sessionMedia.mimeType,
  externalUrl: sessionMedia.externalUrl,
  captionAr: sessionMedia.captionAr,
  captionEn: sessionMedia.captionEn,
  createdAt: sessionMedia.createdAt,
};

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const result = await db.insert(contacts).values(insertContact).returning();
    return result[0];
  }

  async getContacts(): Promise<Contact[]> {
    return await db.select().from(contacts).orderBy(desc(contacts.createdAt));
  }

  async getPublications(): Promise<Publication[]> {
    return await db.select().from(publications).orderBy(desc(publications.createdAt));
  }

  async createPublication(insertPublication: InsertPublication): Promise<Publication> {
    const result = await db.insert(publications).values(insertPublication).returning();
    return result[0];
  }

  async deletePublication(id: string): Promise<void> {
    await db.delete(publications).where(eq(publications.id, id));
  }

  async createMemberApplication(data: InsertMemberApplication): Promise<MemberApplication> {
    const result = await db.insert(memberApplications).values(data).returning();
    return result[0];
  }

  async getMemberApplications(): Promise<MemberApplication[]> {
    return await db.select().from(memberApplications).orderBy(desc(memberApplications.createdAt));
  }

  async getActivities(programId?: string): Promise<Activity[]> {
    if (programId) {
      return await db.select().from(activities)
        .where(eq(activities.programId, programId))
        .orderBy(activities.eventDate);
    }
    return await db.select().from(activities).orderBy(activities.eventDate);
  }

  async createActivity(data: InsertActivity): Promise<Activity> {
    const result = await db.insert(activities).values(data).returning();
    return result[0];
  }

  async deleteActivity(id: string): Promise<void> {
    await db.delete(activities).where(eq(activities.id, id));
  }

  async getActivityRegistrations(activityId?: string): Promise<ActivityRegistration[]> {
    if (activityId) {
      return await db.select().from(activityRegistrations)
        .where(eq(activityRegistrations.activityId, activityId))
        .orderBy(desc(activityRegistrations.createdAt));
    }
    return await db.select().from(activityRegistrations).orderBy(desc(activityRegistrations.createdAt));
  }

  async createActivityRegistration(data: InsertActivityRegistration): Promise<ActivityRegistration> {
    const result = await db.insert(activityRegistrations).values(data).returning();
    return result[0];
  }

  // ── Sessions ──────────────────────────────────────────────
  async getSessions(): Promise<Session[]> {
    return await db.select().from(sessions).orderBy(asc(sessions.sessionDate), asc(sessions.startTime));
  }

  async getSession(id: string): Promise<Session | undefined> {
    const result = await db.select().from(sessions).where(eq(sessions.id, id));
    return result[0];
  }

  async createSession(data: InsertSession): Promise<Session> {
    const result = await db.insert(sessions).values(data).returning();
    return result[0];
  }

  async updateSession(id: string, data: Partial<InsertSession>): Promise<Session | undefined> {
    const result = await db.update(sessions).set(data).where(eq(sessions.id, id)).returning();
    return result[0];
  }

  async deleteSession(id: string): Promise<void> {
    await db.transaction(async (tx) => {
      await tx.delete(sessionRegistrations).where(eq(sessionRegistrations.sessionId, id));
      await tx.delete(sessionMedia).where(eq(sessionMedia.sessionId, id));
      await tx.delete(sessions).where(eq(sessions.id, id));
    });
  }

  async getRegistrationCounts(): Promise<Record<string, number>> {
    const rows = await db
      .select({ sessionId: sessionRegistrations.sessionId, count: sql<number>`count(*)::int` })
      .from(sessionRegistrations)
      .groupBy(sessionRegistrations.sessionId);
    return Object.fromEntries(rows.map((r) => [r.sessionId, r.count]));
  }

  async getMediaCounts(): Promise<Record<string, number>> {
    const rows = await db
      .select({ sessionId: sessionMedia.sessionId, count: sql<number>`count(*)::int` })
      .from(sessionMedia)
      .groupBy(sessionMedia.sessionId);
    return Object.fromEntries(rows.map((r) => [r.sessionId, r.count]));
  }

  async getSessionRegistrations(sessionId: string): Promise<SessionRegistration[]> {
    return await db.select().from(sessionRegistrations)
      .where(eq(sessionRegistrations.sessionId, sessionId))
      .orderBy(asc(sessionRegistrations.createdAt));
  }

  async findSessionRegistration(sessionId: string, email: string): Promise<SessionRegistration | undefined> {
    const result = await db.select().from(sessionRegistrations)
      .where(and(eq(sessionRegistrations.sessionId, sessionId), eq(sessionRegistrations.email, email)));
    return result[0];
  }

  async createSessionRegistration(sessionId: string, data: InsertSessionRegistration): Promise<SessionRegistration> {
    const result = await db.insert(sessionRegistrations).values({ ...data, sessionId }).returning();
    return result[0];
  }

  async deleteSessionRegistration(id: string): Promise<void> {
    await db.delete(sessionRegistrations).where(eq(sessionRegistrations.id, id));
  }

  async getSessionMedia(sessionId: string) {
    return await db.select(mediaColumns).from(sessionMedia)
      .where(eq(sessionMedia.sessionId, sessionId))
      .orderBy(asc(sessionMedia.createdAt));
  }

  async getMediaFile(id: string): Promise<SessionMediaRow | undefined> {
    const result = await db.select().from(sessionMedia).where(eq(sessionMedia.id, id));
    return result[0];
  }

  async createSessionMedia(data: Omit<SessionMediaRow, "id" | "createdAt">) {
    const result = await db.insert(sessionMedia).values(data).returning(mediaColumns);
    return result[0];
  }

  async deleteSessionMedia(id: string): Promise<void> {
    await db.delete(sessionMedia).where(eq(sessionMedia.id, id));
  }
}

export const storage = new DatabaseStorage();
