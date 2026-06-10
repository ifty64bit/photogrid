import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql, relations } from 'drizzle-orm';

export const categories = sqliteTable('categories', {
	id: text('id').primaryKey(),
	name: text('name').notNull().unique(),
	slug: text('slug').notNull().unique()
});

export const photos = sqliteTable('photos', {
	id: text('id').primaryKey(),
	title: text('title').notNull().default(''),
	description: text('description').notNull().default(''),
	cloudinaryId: text('cloudinary_id').notNull().unique(),
	cloudinaryUrl: text('cloudinary_url').notNull(),
	secureUrl: text('secure_url').notNull(),
	width: integer('width').notNull(),
	height: integer('height').notNull(),
	format: text('format').notNull(),
	altText: text('alt_text').notNull().default(''),
	categoryId: text('category_id').references(() => categories.id),
	tags: text('tags').notNull().default('[]'),
	featured: integer('featured', { mode: 'boolean' }).notNull().default(false),
	sortOrder: integer('sort_order').notNull().default(0),
	takenAt: text('taken_at').notNull().default(''),
	createdAt: text('created_at')
		.notNull()
		.default(sql`(current_timestamp)`),
	updatedAt: text('updated_at')
		.notNull()
		.default(sql`(current_timestamp)`)
});

export const photosRelations = relations(photos, ({ one }) => ({
	category: one(categories, {
		fields: [photos.categoryId],
		references: [categories.id]
	})
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
	photos: many(photos)
}));
