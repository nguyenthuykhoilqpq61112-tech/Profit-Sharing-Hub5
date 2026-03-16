import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { hashPassword, verifyPassword, generateInviteCode } from "../lib/auth.js";
import { RegisterBody, LoginBody } from "@workspace/api-zod";

const router = Router();

router.post("/register", async (req, res) => {
  try {
    const body = RegisterBody.parse(req.body);
    
    const existing = await db.select().from(usersTable).where(eq(usersTable.email, body.email)).limit(1);
    if (existing.length > 0) {
      res.status(400).json({ error: "Bad Request", message: "该邮箱已被注册" });
      return;
    }

    const existingUsername = await db.select().from(usersTable).where(eq(usersTable.username, body.username)).limit(1);
    if (existingUsername.length > 0) {
      res.status(400).json({ error: "Bad Request", message: "该用户名已被使用" });
      return;
    }

    let invitedBy: number | undefined;
    if (body.inviteCode) {
      const inviter = await db.select().from(usersTable).where(eq(usersTable.inviteCode, body.inviteCode)).limit(1);
      if (inviter.length > 0) {
        invitedBy = inviter[0].id;
        await db.update(usersTable).set({ inviteCount: inviter[0].inviteCount + 1 }).where(eq(usersTable.id, inviter[0].id));
      }
    }

    const inviteCode = generateInviteCode();
    const [user] = await db.insert(usersTable).values({
      username: body.username,
      email: body.email,
      passwordHash: hashPassword(body.password),
      membershipType: "free",
      inviteCode,
      inviteCount: 0,
      invitedBy: invitedBy || null,
    }).returning();

    res.cookie("userId", String(user.id), { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        membershipType: user.membershipType,
        membershipExpiry: user.membershipExpiry ? user.membershipExpiry.toISOString() : null,
        createdAt: user.createdAt.toISOString(),
        inviteCode: user.inviteCode,
      },
      message: "注册成功！"
    });
  } catch (err: unknown) {
    console.error("Register error:", err);
    res.status(400).json({ error: "Bad Request", message: "注册失败，请检查输入" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const body = LoginBody.parse(req.body);
    const [user] = await db.select().from(usersTable).where(eq(usersTable.email, body.email)).limit(1);
    
    if (!user || !verifyPassword(body.password, user.passwordHash)) {
      res.status(401).json({ error: "Unauthorized", message: "邮箱或密码错误" });
      return;
    }

    res.cookie("userId", String(user.id), { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        membershipType: user.membershipType,
        membershipExpiry: user.membershipExpiry ? user.membershipExpiry.toISOString() : null,
        createdAt: user.createdAt.toISOString(),
        inviteCode: user.inviteCode,
      },
      message: "登录成功！"
    });
  } catch (err: unknown) {
    console.error("Login error:", err);
    res.status(401).json({ error: "Unauthorized", message: "登录失败" });
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie("userId");
  res.json({ message: "已退出登录", success: true });
});

router.get("/me", async (req, res) => {
  const userId = req.cookies?.["userId"];
  if (!userId) {
    res.status(401).json({ error: "Unauthorized", message: "未登录" });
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
    createdAt: user.createdAt.toISOString(),
    inviteCode: user.inviteCode,
  });
});

export default router;
