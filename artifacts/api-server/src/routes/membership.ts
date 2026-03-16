import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { PurchaseMembershipBody } from "@workspace/api-zod";

const router = Router();

const plans = [
  {
    id: "vip-monthly",
    name: "VIP月会员",
    price: 29.9,
    duration: 30,
    type: "vip" as const,
    features: [
      "解锁所有付费项目",
      "查看完整项目教程",
      "获取项目分享链接",
      "专属VIP客服",
      "每月更新优质资源",
    ],
  },
  {
    id: "vip-quarterly",
    name: "VIP季度会员",
    price: 79.9,
    duration: 90,
    type: "vip" as const,
    features: [
      "解锁所有付费项目",
      "查看完整项目教程",
      "获取项目分享链接",
      "专属VIP客服",
      "每月更新优质资源",
      "季度专属资料包",
    ],
  },
  {
    id: "svip-yearly",
    name: "SVIP年度会员",
    price: 199.9,
    duration: 365,
    type: "svip" as const,
    features: [
      "解锁所有付费项目",
      "查看完整项目教程",
      "获取项目分享链接",
      "专属1对1客服",
      "每月更新优质资源",
      "年度专属资料包",
      "内部群聊权限",
      "优先体验新功能",
    ],
  },
];

router.get("/plans", (_req, res) => {
  res.json(plans);
});

router.post("/purchase", async (req, res) => {
  try {
    const userId = req.cookies?.["userId"];
    if (!userId) {
      res.status(401).json({ error: "Unauthorized", message: "请先登录" });
      return;
    }

    const body = PurchaseMembershipBody.parse(req.body);
    const plan = plans.find(p => p.id === body.planId);
    
    if (!plan) {
      res.status(400).json({ error: "Bad Request", message: "无效的会员套餐" });
      return;
    }

    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, parseInt(userId, 10))).limit(1);
    if (!user) {
      res.status(401).json({ error: "Unauthorized", message: "用户不存在" });
      return;
    }

    const now = new Date();
    const currentExpiry = user.membershipExpiry && user.membershipExpiry > now ? user.membershipExpiry : now;
    const newExpiry = new Date(currentExpiry);
    newExpiry.setDate(newExpiry.getDate() + plan.duration);

    await db.update(usersTable).set({
      membershipType: plan.type,
      membershipExpiry: newExpiry,
    }).where(eq(usersTable.id, user.id));

    res.json({ message: `成功开通${plan.name}！有效期至 ${newExpiry.toLocaleDateString("zh-CN")}`, success: true });
  } catch (err) {
    console.error("Purchase membership error:", err);
    res.status(500).json({ error: "Internal Server Error", message: "购买失败" });
  }
});

export default router;
