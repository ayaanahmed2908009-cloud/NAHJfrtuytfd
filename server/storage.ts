import { db } from "./db";
import { users, contacts, publications, type User, type InsertUser, type Contact, type InsertContact, type Publication, type InsertPublication } from "@shared/schema";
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
}

export const storage = new DatabaseStorage();
