import { Router } from "express";
import { db } from "@workspace/db";
import { tutorialsTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { GetTutorialsQueryParams } from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const query = GetTutorialsQueryParams.parse(req.query);
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const offset = (page - 1) * limit;

    const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(tutorialsTable);
    const tutorials = await db.select().from(tutorialsTable).limit(limit).offset(offset).orderBy(tutorialsTable.createdAt);

    const userId = req.cookies?.["userId"];
    let isMember = false;
    if (userId) {
      const { usersTable } = await import("@workspace/db");
      const [user] = await db.select().from(usersTable).where(eq(usersTable.id, parseInt(userId, 10))).limit(1);
      isMember = user?.membershipType !== "free";
    }

    res.json({
      tutorials: tutorials.map(t => ({
        ...t,
        tags: (t.tags as string[]) || [],
        createdAt: t.createdAt.toISOString(),
        isLocked: t.type === "paid" && !isMember,
        content: t.type === "paid" && !isMember ? t.content.substring(0, 200) + "...\n\n[此内容需要VIP会员权限]" : t.content,
      })),
      total: Number(count),
      page,
      totalPages: Math.ceil(Number(count) / limit),
    });
  } catch (err) {
    console.error("Get tutorials error:", err);
    res.status(500).json({ error: "Internal Server Error", message: "获取教程失败" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const [tutorial] = await db.select().from(tutorialsTable).where(eq(tutorialsTable.id, id)).limit(1);
    
    if (!tutorial) {
      res.status(404).json({ error: "Not Found", message: "教程不存在" });
      return;
    }

    await db.update(tutorialsTable).set({ viewCount: tutorial.viewCount + 1 }).where(eq(tutorialsTable.id, id));

    const userId = req.cookies?.["userId"];
    let isMember = false;
    if (userId) {
      const { usersTable } = await import("@workspace/db");
      const [user] = await db.select().from(usersTable).where(eq(usersTable.id, parseInt(userId, 10))).limit(1);
      isMember = user?.membershipType !== "free";
    }

    const isLocked = tutorial.type === "paid" && !isMember;

    res.json({
      ...tutorial,
      tags: (tutorial.tags as string[]) || [],
      createdAt: tutorial.createdAt.toISOString(),
      isLocked,
      content: isLocked ? tutorial.content.substring(0, 300) + "...\n\n[升级VIP会员解锁完整内容]" : tutorial.content,
    });
  } catch (err) {
    console.error("Get tutorial error:", err);
    res.status(500).json({ error: "Internal Server Error", message: "获取教程详情失败" });
  }
});

export default router;
