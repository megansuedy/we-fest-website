import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
export const pageProgress = sqliteTable('page_progress', {
 slug: text('slug').primaryKey(), status: text('status').notNull(), contentNeeds: text('content_needs').notNull(),
 notes: text('notes').notNull(), owner: text('owner').notNull(), updatedAt: text('updated_at').notNull(), updatedBy: text('updated_by').notNull(),
});
export const pageHistory = sqliteTable('page_history', {
 id: integer('id').primaryKey({autoIncrement:true}), slug: text('slug').notNull(), status: text('status').notNull(),
 contentNeeds: text('content_needs').notNull(), notes: text('notes').notNull(), owner: text('owner').notNull(), updatedAt: text('updated_at').notNull(), updatedBy: text('updated_by').notNull(),
});
