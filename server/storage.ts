import { db } from "./db";
import {
  users, contacts, publications, memberApplications, activities, activityRegistrations,
  type User, type InsertUser,
  type Contact, type InsertContact,
  type Publication, type InsertPublication,
  type MemberApplication, type InsertMemberApplication,
  type Activity, type InsertActivity,
  type ActivityRegistration, type InsertActivityRegistration,
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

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
}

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
}

export const storage = new DatabaseStorage();
