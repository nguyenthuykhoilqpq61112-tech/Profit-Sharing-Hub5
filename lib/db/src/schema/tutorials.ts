import { pgTable, text, serial, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const tutorialsTable = pgTable("tutorials", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  content: text("content").notNull(),
  difficulty: text("difficulty").notNull().default("beginner"),
  duration: text("duration").notNull().default("30分钟"),
  viewCount: integer("view_count").notNull().default(0),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  thumbnailUrl: text("thumbnail_url"),
  type: text("type").notNull().default("free"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertTutorialSchema = createInsertSchema(tutorialsTable).omit({ id: true, createdAt: true });
export type InsertTutorial = z.infer<typeof insertTutorialSchema>;
export type Tutorial = typeof tutorialsTable.$inferSelect;
