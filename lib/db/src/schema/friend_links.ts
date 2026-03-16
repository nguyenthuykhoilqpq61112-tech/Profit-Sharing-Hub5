import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const friendLinksTable = pgTable("friend_links", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  url: text("url").notNull(),
  description: text("description"),
  logoUrl: text("logo_url"),
});

export const insertFriendLinkSchema = createInsertSchema(friendLinksTable).omit({ id: true });
export type InsertFriendLink = z.infer<typeof insertFriendLinkSchema>;
export type FriendLink = typeof friendLinksTable.$inferSelect;
