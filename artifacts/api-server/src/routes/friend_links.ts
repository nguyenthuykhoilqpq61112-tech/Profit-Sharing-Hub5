import { Router } from "express";
import { db } from "@workspace/db";
import { friendLinksTable } from "@workspace/db";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const links = await db.select().from(friendLinksTable).orderBy(friendLinksTable.id);
    res.json(links);
  } catch (err) {
    console.error("Get friend links error:", err);
    res.status(500).json({ error: "Internal Server Error", message: "获取友情链接失败" });
  }
});

export default router;
