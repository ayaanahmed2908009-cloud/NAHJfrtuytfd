import express, { type Express, type Request, type Response, type NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertContactSchema,
  insertPublicationSchema,
  insertMemberApplicationSchema,
  insertActivitySchema,
  insertActivityRegistrationSchema,
  insertSessionSchema,
  insertSessionRegistrationSchema,
  type Session,
  type PublicSession,
  type SessionMediaItem,
  type SessionMediaRow,
} from "@shared/schema";
import { bootstrapSessions } from "./bootstrap";

// Admin password: set ADMIN_PASSWORD to override the built-in default.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "nahj-admin-2024";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

// Session times are stored as Riyadh local time (UTC+3, no DST).
function sessionEnd(s: Session) {
  return new Date(`${s.sessionDate}T${s.endTime}:00+03:00`);
}

function toMediaItem(m: Omit<SessionMediaRow, "data">): SessionMediaItem {
  return {
    id: m.id,
    sessionId: m.sessionId,
    kind: m.kind,
    url: m.externalUrl || `/api/media/${m.id}`,
    captionAr: m.captionAr,
    captionEn: m.captionEn,
    createdAt: m.createdAt,
  };
}

async function listPublicSessions(): Promise<PublicSession[]> {
  const [all, regCounts, mediaCounts] = await Promise.all([
    storage.getSessions(),
    storage.getRegistrationCounts(),
    storage.getMediaCounts(),
  ]);
  const now = Date.now();
  return all.map((s) => {
    const registeredCount = regCounts[s.id] ?? 0;
    return {
      ...s,
      registeredCount,
      spotsLeft: s.capacity == null ? null : Math.max(0, s.capacity - registeredCount),
      isPast: sessionEnd(s).getTime() < now,
      mediaCount: mediaCounts[s.id] ?? 0,
    };
  });
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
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

  // ── Sessions ───────────────────────────────────────────────
  await bootstrapSessions();

  app.get("/api/admin/check", requireAdmin, (_req, res) => res.json({ ok: true }));

  app.get("/api/sessions", async (_req, res) => {
    try {
      return res.json(await listPublicSessions());
    } catch (error) {
      console.error("Error fetching sessions:", error);
      return res.status(500).json({ error: "Failed to fetch sessions" });
    }
  });

  app.get("/api/sessions/:id/media", async (req, res) => {
    try {
      const media = await storage.getSessionMedia(req.params.id);
      return res.json(media.map(toMediaItem));
    } catch (error) {
      console.error("Error fetching media:", error);
      return res.status(500).json({ error: "Failed to fetch media" });
    }
  });

  app.get("/api/media/:id", async (req, res) => {
    try {
      const file = await storage.getMediaFile(req.params.id);
      if (!file) return res.status(404).end();
      if (file.externalUrl) return res.redirect(file.externalUrl);
      if (!file.data) return res.status(404).end();
      res.setHeader("Content-Type", file.mimeType || "application/octet-stream");
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      res.setHeader("X-Content-Type-Options", "nosniff");
      return res.end(file.data);
    } catch (error) {
      console.error("Error serving media:", error);
      return res.status(500).end();
    }
  });

  app.post("/api/sessions/:id/register", async (req, res) => {
    try {
      const parsed = insertSessionRegistrationSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "invalid", details: parsed.error.issues });
      }
      const session = (await listPublicSessions()).find((s) => s.id === req.params.id);
      if (!session) return res.status(404).json({ error: "not_found" });
      if (session.isPast || !session.registrationOpen) {
        return res.status(409).json({ error: "closed" });
      }
      if (session.spotsLeft !== null && session.spotsLeft <= 0) {
        return res.status(409).json({ error: "full" });
      }
      if (await storage.findSessionRegistration(session.id, parsed.data.email)) {
        return res.status(409).json({ error: "duplicate" });
      }
      const reg = await storage.createSessionRegistration(session.id, parsed.data);
      return res.status(201).json({ id: reg.id });
    } catch (error: any) {
      if (error?.code === "23505") return res.status(409).json({ error: "duplicate" });
      console.error("Error registering for session:", error);
      return res.status(500).json({ error: "Failed to register" });
    }
  });

  app.post("/api/admin/sessions", requireAdmin, async (req, res) => {
    try {
      const parsed = insertSessionSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
      }
      return res.status(201).json(await storage.createSession(parsed.data));
    } catch (error) {
      console.error("Error creating session:", error);
      return res.status(500).json({ error: "Failed to create session" });
    }
  });

  app.patch("/api/admin/sessions/:id", requireAdmin, async (req, res) => {
    try {
      const parsed = insertSessionSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
      }
      const updated = await storage.updateSession(req.params.id, parsed.data);
      if (!updated) return res.status(404).json({ error: "Not found" });
      return res.json(updated);
    } catch (error) {
      console.error("Error updating session:", error);
      return res.status(500).json({ error: "Failed to update session" });
    }
  });

  app.delete("/api/admin/sessions/:id", requireAdmin, async (req, res) => {
    try {
      await storage.deleteSession(req.params.id);
      return res.json({ success: true });
    } catch (error) {
      console.error("Error deleting session:", error);
      return res.status(500).json({ error: "Failed to delete session" });
    }
  });

  app.get("/api/admin/sessions/:id/registrations", requireAdmin, async (req, res) => {
    try {
      return res.json(await storage.getSessionRegistrations(req.params.id));
    } catch (error) {
      console.error("Error fetching session registrations:", error);
      return res.status(500).json({ error: "Failed to fetch registrations" });
    }
  });

  app.delete("/api/admin/session-registrations/:id", requireAdmin, async (req, res) => {
    try {
      await storage.deleteSessionRegistration(req.params.id);
      return res.json({ success: true });
    } catch (error) {
      console.error("Error deleting registration:", error);
      return res.status(500).json({ error: "Failed to delete registration" });
    }
  });

  // Image upload: raw bytes in the body, Content-Type set to the image type.
  app.post(
    "/api/admin/sessions/:id/media",
    requireAdmin,
    express.raw({ type: ALLOWED_IMAGE_TYPES, limit: MAX_IMAGE_BYTES }),
    async (req, res) => {
      try {
        const mimeType = (req.headers["content-type"] || "").split(";")[0].trim();
        if (!ALLOWED_IMAGE_TYPES.includes(mimeType) || !Buffer.isBuffer(req.body) || req.body.length === 0) {
          return res.status(400).json({ error: "Upload a JPEG, PNG, WebP or GIF image" });
        }
        if (!(await storage.getSession(req.params.id))) {
          return res.status(404).json({ error: "Session not found" });
        }
        const caption = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim().slice(0, 300) : null);
        const item = await storage.createSessionMedia({
          sessionId: req.params.id,
          kind: "image",
          mimeType,
          data: req.body,
          externalUrl: null,
          captionAr: caption(req.query.captionAr),
          captionEn: caption(req.query.captionEn),
        });
        return res.status(201).json(toMediaItem(item));
      } catch (error) {
        console.error("Error uploading media:", error);
        return res.status(500).json({ error: "Failed to upload" });
      }
    },
  );

  // Add a photo or video hosted elsewhere (e.g. a YouTube or Drive link).
  app.post("/api/admin/sessions/:id/media-url", requireAdmin, async (req, res) => {
    try {
      const { url, kind, captionAr, captionEn } = req.body ?? {};
      if (typeof url !== "string" || !/^https?:\/\//i.test(url)) {
        return res.status(400).json({ error: "A valid http(s) URL is required" });
      }
      if (!(await storage.getSession(req.params.id))) {
        return res.status(404).json({ error: "Session not found" });
      }
      const item = await storage.createSessionMedia({
        sessionId: req.params.id,
        kind: kind === "video" ? "video" : "image",
        mimeType: null,
        data: null,
        externalUrl: url.trim(),
        captionAr: typeof captionAr === "string" && captionAr.trim() ? captionAr.trim() : null,
        captionEn: typeof captionEn === "string" && captionEn.trim() ? captionEn.trim() : null,
      });
      return res.status(201).json(toMediaItem(item));
    } catch (error) {
      console.error("Error adding media URL:", error);
      return res.status(500).json({ error: "Failed to add media" });
    }
  });

  app.delete("/api/admin/media/:id", requireAdmin, async (req, res) => {
    try {
      await storage.deleteSessionMedia(req.params.id);
      return res.json({ success: true });
    } catch (error) {
      console.error("Error deleting media:", error);
      return res.status(500).json({ error: "Failed to delete media" });
    }
  });

  return httpServer;
}
