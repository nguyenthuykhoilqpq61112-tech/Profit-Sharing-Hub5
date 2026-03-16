import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { UpdateUserProfileBody } from "@workspace/api-zod";

const router = Router();

router.get("/profile", async (req, res) => {
  try {
    const userId = req.cookies?.["userId"];
    if (!userId) {
      res.status(401).json({ error: "Unauthorized", message: "请先登录" });
      return;
    }

    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, parseInt(userId, 10))).limit(1);
    if (!user) {
      res.status(401).json({ error: "Unauthorized", message: "用户不存在" });
      return;
    }

    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      membershipType: user.membershipType,
      membershipExpiry: user.membershipExpiry ? user.membershipExpiry.toISOString() : null,
      inviteCode: user.inviteCode,
      inviteCount: user.inviteCount,
      createdAt: user.createdAt.toISOString(),
    });
  } catch (err) {
    console.error("Get profile error:", err);
    res.status(500).json({ error: "Internal Server Error", message: "获取用户信息失败" });
  }
});

router.put("/profile", async (req, res) => {
  try {
    const userId = req.cookies?.["userId"];
    if (!userId) {
      res.status(401).json({ error: "Unauthorized", message: "请先登录" });
      return;
    }

    const body = UpdateUserProfileBody.parse(req.body);

    if (body.username) {
      const existing = await db.select().from(usersTable).where(eq(usersTable.username, body.username)).limit(1);
      if (existing.length > 0 && existing[0].id !== parseInt(userId, 10)) {
        res.status(400).json({ error: "Bad Request", message: "该用户名已被使用" });
        return;
      }
      await db.update(usersTable).set({ username: body.username }).where(eq(usersTable.id, parseInt(userId, 10)));
    }

    res.json({ message: "个人信息更新成功", success: true });
  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ error: "Internal Server Error", message: "更新失败" });
  }
});

export default router;
