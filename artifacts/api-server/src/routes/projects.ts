import { Router } from "express";
import { db } from "@workspace/db";
import { projectsTable } from "@workspace/db";
import { eq, sql, and } from "drizzle-orm";
import { GetProjectsQueryParams } from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const query = GetProjectsQueryParams.parse(req.query);
    const page = query.page ?? 1;
    const limit = query.limit ?? 12;
    const offset = (page - 1) * limit;

    let whereCondition;
    if (query.type && query.type !== "all") {
      whereCondition = eq(projectsTable.type, query.type);
    }

    const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(projectsTable).where(whereCondition);
    const projects = await db.select().from(projectsTable).where(whereCondition).limit(limit).offset(offset).orderBy(projectsTable.createdAt);

    const userId = req.cookies?.["userId"];
    let isMember = false;
    if (userId) {
      const { usersTable } = await import("@workspace/db");
      const [user] = await db.select().from(usersTable).where(eq(usersTable.id, parseInt(userId, 10))).limit(1);
      isMember = user?.membershipType !== "free";
    }

    const result = projects.map(p => ({
      ...p,
      tags: (p.tags as string[]) || [],
      createdAt: p.createdAt.toISOString(),
      membershipExpiry: null,
      isLocked: p.type === "paid" && !isMember,
      content: p.type === "paid" && !isMember ? p.content.substring(0, 200) + "...\n\n[此内容需要VIP会员权限]" : p.content,
    }));

    res.json({
      projects: result,
      total: Number(count),
      page,
      totalPages: Math.ceil(Number(count) / limit),
    });
  } catch (err) {
    console.error("Get projects error:", err);
    res.status(500).json({ error: "Internal Server Error", message: "获取项目失败" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const [project] = await db.select().from(projectsTable).where(eq(projectsTable.id, id)).limit(1);
    
    if (!project) {
      res.status(404).json({ error: "Not Found", message: "项目不存在" });
      return;
    }

    await db.update(projectsTable).set({ viewCount: project.viewCount + 1 }).where(eq(projectsTable.id, id));

    const userId = req.cookies?.["userId"];
    let isMember = false;
    if (userId) {
      const { usersTable } = await import("@workspace/db");
      const [user] = await db.select().from(usersTable).where(eq(usersTable.id, parseInt(userId, 10))).limit(1);
      isMember = user?.membershipType !== "free";
    }

    const isLocked = project.type === "paid" && !isMember;

    res.json({
      ...project,
      tags: (project.tags as string[]) || [],
      createdAt: project.createdAt.toISOString(),
      isLocked,
      content: isLocked ? project.content.substring(0, 300) + "...\n\n[升级VIP会员解锁完整内容]" : project.content,
    });
  } catch (err) {
    console.error("Get project error:", err);
    res.status(500).json({ error: "Internal Server Error", message: "获取项目详情失败" });
  }
});

router.get("/:id/share-link", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const [project] = await db.select().from(projectsTable).where(eq(projectsTable.id, id)).limit(1);

    if (!project) {
      res.status(404).json({ error: "Not Found", message: "项目不存在" });
      return;
    }

    const userId = req.cookies?.["userId"];
    const inviteParam = userId ? `?ref=${userId}` : "";
    const domain = process.env.REPLIT_DEV_DOMAIN || "localhost";
    const shareLink = `https://${domain}/projects/${id}${inviteParam}`;

    res.json({
      shareLink,
      projectTitle: project.title,
    });
  } catch (err) {
    console.error("Get share link error:", err);
    res.status(500).json({ error: "Internal Server Error", message: "获取分享链接失败" });
  }
});

export default router;
