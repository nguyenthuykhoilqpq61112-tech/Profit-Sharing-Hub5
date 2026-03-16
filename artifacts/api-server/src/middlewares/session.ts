import { Request, Response, NextFunction } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

declare global {
  namespace Express {
    interface Request {
      userId?: number;
    }
  }
}

export async function sessionMiddleware(req: Request, _res: Response, next: NextFunction) {
  const userId = req.cookies?.["userId"];
  if (userId) {
    req.userId = parseInt(userId, 10);
  }
  next();
}

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.userId) {
    res.status(401).json({ error: "Unauthorized", message: "请先登录" });
    return;
  }
  next();
}

export async function requireVip(req: Request, res: Response, next: NextFunction) {
  if (!req.userId) {
    res.status(401).json({ error: "Unauthorized", message: "请先登录" });
    return;
  }
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, req.userId)).limit(1);
  if (!user || user.membershipType === "free") {
    res.status(403).json({ error: "Forbidden", message: "此内容需要VIP会员权限" });
    return;
  }
  next();
}
