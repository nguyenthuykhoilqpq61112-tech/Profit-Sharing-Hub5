import { Router } from "express";
import { db } from "@workspace/db";
import { articlesTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { GetArticlesQueryParams } from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const query = GetArticlesQueryParams.parse(req.query);
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const offset = (page - 1) * limit;

    const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(articlesTable);
    const articles = await db.select().from(articlesTable).limit(limit).offset(offset).orderBy(articlesTable.createdAt);

    res.json({
      articles: articles.map(a => ({
        ...a,
        tags: (a.tags as string[]) || [],
        createdAt: a.createdAt.toISOString(),
      })),
      total: Number(count),
      page,
      totalPages: Math.ceil(Number(count) / limit),
    });
  } catch (err) {
    console.error("Get articles error:", err);
    res.status(500).json({ error: "Internal Server Error", message: "获取文章失败" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const [article] = await db.select().from(articlesTable).where(eq(articlesTable.id, id)).limit(1);
    
    if (!article) {
      res.status(404).json({ error: "Not Found", message: "文章不存在" });
      return;
    }

    await db.update(articlesTable).set({ viewCount: article.viewCount + 1 }).where(eq(articlesTable.id, id));

    res.json({
      ...article,
      tags: (article.tags as string[]) || [],
      createdAt: article.createdAt.toISOString(),
    });
  } catch (err) {
    console.error("Get article error:", err);
    res.status(500).json({ error: "Internal Server Error", message: "获取文章详情失败" });
  }
});

export default router;
