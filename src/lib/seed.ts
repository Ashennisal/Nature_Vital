import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_FAQS } from "./initialData";
import { getMySQLPool } from "./mysql";

export async function seedDatabase() {
  console.log("🌱 Seeding Nature Vital Wellness Centre database...");
  const pool = getMySQLPool();
  if (!pool) {
    console.log("⚠️ MySQL connection not configured. Using high-performance JSON data store.");
    return;
  }

  try {
    // Categories
    for (const cat of INITIAL_CATEGORIES) {
      await pool.query(
        `INSERT INTO Category (id, name, slug, description, image, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, ?, NOW(), NOW())
         ON DUPLICATE KEY UPDATE name=VALUES(name), description=VALUES(description), image=VALUES(image)`,
        [cat.id, cat.name, cat.slug, cat.description, cat.image]
      );
    }

    // Products
    for (const p of INITIAL_PRODUCTS) {
      await pool.query(
        `INSERT INTO Product (id, name, slug, subtitle, description, usageGuide, price, originalPrice, stock, inStock, isFeatured, isBestSeller, rating, reviewCount, image, categorySlug, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
         ON DUPLICATE KEY UPDATE name=VALUES(name), price=VALUES(price), stock=VALUES(stock), isFeatured=VALUES(isFeatured), isBestSeller=VALUES(isBestSeller)`,
        [
          p.id,
          p.name,
          p.slug,
          p.subtitle,
          p.description,
          p.usageGuide,
          p.price,
          p.originalPrice || null,
          p.stock,
          p.inStock,
          p.isFeatured,
          p.isBestSeller,
          p.rating,
          p.reviewCount,
          p.image,
          p.categorySlug,
        ]
      );
    }

    console.log("✅ Seed completed successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
  }
}
