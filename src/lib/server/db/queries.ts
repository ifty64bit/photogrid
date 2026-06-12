import { db } from './index';
import { photos, categories } from './schema';
import { eq, desc, sql } from 'drizzle-orm';

export async function getAllPhotos() {
	return db.query.photos.findMany({
		with: { category: true },
		orderBy: (t, { desc }) => [desc(t.sortOrder)]
	});
}

export async function getFeaturedPhotos() {
	return db.query.photos.findMany({
		where: (t, { eq }) => eq(t.featured, true),
		with: { category: true },
		orderBy: (t, { desc }) => [desc(t.sortOrder)]
	});
}

export async function getPhotoById(id: string) {
	return db.query.photos.findFirst({
		where: (t, { eq }) => eq(t.id, id),
		with: { category: true }
	});
}

export async function getPhotosByCategoryId(categoryId: string) {
	return db.query.photos.findMany({
		where: (t, { eq }) => eq(t.categoryId, categoryId),
		with: { category: true },
		orderBy: (t, { desc }) => [desc(t.sortOrder)]
	});
}

export async function getPhotosByCategorySlug(slug: string) {
	const cat = await db.query.categories.findFirst({
		where: (t, { eq }) => eq(t.slug, slug)
	});
	if (!cat) return [];
	return getPhotosByCategoryId(cat.id);
}

export async function getAllCategories() {
	return db.select().from(categories).orderBy(categories.name);
}

export async function getCategoryById(id: string) {
	return db.select().from(categories).where(eq(categories.id, id)).get();
}

export async function getCategoryBySlug(slug: string) {
	return db.select().from(categories).where(eq(categories.slug, slug)).get();
}

export async function createCategory(data: typeof categories.$inferInsert) {
	return db.insert(categories).values(data).returning().get();
}

export async function createPhoto(data: typeof photos.$inferInsert) {
	return db.insert(photos).values(data).returning().get();
}

export async function updatePhoto(id: string, data: Partial<typeof photos.$inferInsert>) {
	return db.update(photos).set(data).where(eq(photos.id, id)).returning().get();
}

export async function deletePhoto(id: string) {
	return db.delete(photos).where(eq(photos.id, id)).returning().get();
}

export async function updateCategory(id: string, data: Partial<typeof categories.$inferInsert>) {
	return db.update(categories).set(data).where(eq(categories.id, id)).returning().get();
}

export async function deleteCategory(id: string) {
	return db.delete(categories).where(eq(categories.id, id)).returning().get();
}

export async function getCategoryCounts() {
	return db
		.select({
			name: categories.name,
			slug: categories.slug,
			count: sql<number>`count(${photos.id})`
		})
		.from(categories)
		.leftJoin(photos, eq(categories.id, photos.categoryId))
		.groupBy(categories.id);
}
