import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertContactSchema,
  insertPublicationSchema,
  insertMemberApplicationSchema,
  insertActivitySchema,
  insertActivityRegistrationSchema,
} from "@shared/schema";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!ADMIN_PASSWORD) {
    return res.status(503).json({ error: "Admin access not configured" });
  }
  const password = req.headers["x-admin-password"];
  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // ── Contacts ──────────────────────────────────────────────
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

  // ── Publications ───────────────────────────────────────────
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

  // ── Contacts (admin) ───────────────────────────────────────
  app.get("/api/admin/contacts", requireAdmin, async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      return res.json(contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      return res.status(500).json({ error: "Failed to fetch contacts" });
    }
  });

  // ── Member Applications ────────────────────────────────────
  app.post("/api/member-applications", async (req, res) => {
    try {
      const parsed = insertMemberApplicationSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
      }
      const application = await storage.createMemberApplication(parsed.data);
      return res.status(201).json(application);
    } catch (error) {
      console.error("Error creating member application:", error);
      return res.status(500).json({ error: "Failed to submit application" });
    }
  });

  app.get("/api/admin/member-applications", requireAdmin, async (req, res) => {
    try {
      const applications = await storage.getMemberApplications();
      return res.json(applications);
    } catch (error) {
      console.error("Error fetching member applications:", error);
      return res.status(500).json({ error: "Failed to fetch applications" });
    }
  });

  // ── Activities ─────────────────────────────────────────────
  app.get("/api/activities", async (req, res) => {
    try {
      const programId = req.query.programId as string | undefined;
      const acts = await storage.getActivities(programId);
      return res.json(acts);
    } catch (error) {
      console.error("Error fetching activities:", error);
      return res.status(500).json({ error: "Failed to fetch activities" });
    }
  });

  app.post("/api/admin/activities", requireAdmin, async (req, res) => {
    try {
      const parsed = insertActivitySchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
      }
      const activity = await storage.createActivity(parsed.data);
      return res.status(201).json(activity);
    } catch (error) {
      console.error("Error creating activity:", error);
      return res.status(500).json({ error: "Failed to create activity" });
    }
  });

  app.delete("/api/admin/activities/:id", requireAdmin, async (req, res) => {
    try {
      await storage.deleteActivity(req.params.id);
      return res.json({ success: true });
    } catch (error) {
      console.error("Error deleting activity:", error);
      return res.status(500).json({ error: "Failed to delete activity" });
    }
  });

  // ── Activity Registrations ─────────────────────────────────
  app.post("/api/activities/:id/register", async (req, res) => {
    try {
      const parsed = insertActivityRegistrationSchema.safeParse({
        ...req.body,
        activityId: req.params.id,
      });
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
      }
      const registration = await storage.createActivityRegistration(parsed.data);
      return res.status(201).json(registration);
    } catch (error) {
      console.error("Error creating activity registration:", error);
      return res.status(500).json({ error: "Failed to register" });
    }
  });

  app.get("/api/admin/activity-registrations", requireAdmin, async (req, res) => {
    try {
      const activityId = req.query.activityId as string | undefined;
      const regs = await storage.getActivityRegistrations(activityId);
      return res.json(regs);
    } catch (error) {
      console.error("Error fetching registrations:", error);
      return res.status(500).json({ error: "Failed to fetch registrations" });
    }
  });

  return httpServer;
}
