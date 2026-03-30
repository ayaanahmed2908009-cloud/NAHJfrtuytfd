import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertPublicationSchema } from "@shared/schema";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!ADMIN_PASSWORD) {
    return res.status(503).json({ error: "Admin access not configured" });
  }
  const password = req.headers["x-admin-password"] || req.query.adminPassword;
  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const parsed = insertContactSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
      }
      const contact = await storage.createContact(parsed.data);
      return res.status(201).json(contact);
    } catch (error) {
      console.error("Error creating contact:", error);
      return res.status(500).json({ error: "Failed to submit form" });
    }
  });

  app.get("/api/publications", async (req, res) => {
    try {
      const pubs = await storage.getPublications();
      return res.json(pubs);
    } catch (error) {
      console.error("Error fetching publications:", error);
      return res.status(500).json({ error: "Failed to fetch publications" });
    }
  });

  app.post("/api/admin/publications", requireAdmin, async (req, res) => {
    try {
      const parsed = insertPublicationSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
      }
      const publication = await storage.createPublication(parsed.data);
      return res.status(201).json(publication);
    } catch (error) {
      console.error("Error creating publication:", error);
      return res.status(500).json({ error: "Failed to create publication" });
    }
  });

  app.delete("/api/admin/publications/:id", requireAdmin, async (req, res) => {
    try {
      await storage.deletePublication(req.params.id);
      return res.json({ success: true });
    } catch (error) {
      console.error("Error deleting publication:", error);
      return res.status(500).json({ error: "Failed to delete publication" });
    }
  });

  app.get("/api/admin/contacts", requireAdmin, async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      return res.json(contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      return res.status(500).json({ error: "Failed to fetch contacts" });
    }
  });

  return httpServer;
}
