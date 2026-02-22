import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database("boutique.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price_1d REAL,
    price_3d REAL,
    price_7d REAL,
    category_id INTEGER,
    images TEXT, -- JSON array of image URLs
    sizes TEXT, -- JSON array of sizes
    fabric TEXT,
    availability TEXT, -- JSON object or simple status
    is_featured INTEGER DEFAULT 0,
    FOREIGN KEY (category_id) REFERENCES categories(id)
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER,
    customer_name TEXT,
    customer_email TEXT,
    start_date TEXT,
    end_date TEXT,
    total_price REAL,
    status TEXT DEFAULT 'pending',
    FOREIGN KEY (product_id) REFERENCES products(id)
  );

  CREATE TABLE IF NOT EXISTS blog_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    image TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`);

// Seed initial data if empty
const categoryCount = db.prepare("SELECT COUNT(*) as count FROM categories").get() as { count: number };
if (categoryCount.count === 0) {
  const insertCategory = db.prepare("INSERT INTO categories (name, slug) VALUES (?, ?)");
  insertCategory.run("Dresses", "dresses");
  insertCategory.run("Graduation", "graduation");
  insertCategory.run("Wedding Guest", "wedding-guest");
  insertCategory.run("Party & Birthday", "party-birthday");
  insertCategory.run("Soft Streetwear", "soft-streetwear");
  insertCategory.run("Luxury & Designer", "luxury-designer");

  const insertProduct = db.prepare(`
    INSERT INTO products (name, description, price_1d, price_3d, price_7d, category_id, images, sizes, fabric, is_featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertProduct.run(
    "Moonlight Silk Slip",
    "A soft, ethereal silk slip dress in champagne. Perfect for romantic dinners or minimalist wedding guest looks.",
    45, 120, 250,
    1,
    JSON.stringify(["https://picsum.photos/seed/dress1/800/1200", "https://picsum.photos/seed/dress1b/800/1200"]),
    JSON.stringify(["S", "M", "L"]),
    "100% Mulberry Silk",
    1
  );

  insertProduct.run(
    "Blush Petal Gown",
    "Flowy chiffon gown with delicate floral embroidery. Ideal for graduation or garden weddings.",
    60, 160, 350,
    2,
    JSON.stringify(["https://picsum.photos/seed/dress2/800/1200"]),
    JSON.stringify(["XS", "S", "M"]),
    "Chiffon & Lace",
    1
  );

  insertProduct.run(
    "Lavender Dream Mini",
    "A cute, structured mini dress in muted lavender. Great for birthday parties and date nights.",
    35, 90, 200,
    4,
    JSON.stringify(["https://picsum.photos/seed/dress3/800/1200"]),
    JSON.stringify(["S", "M"]),
    "Premium Crepe",
    1
  );

  const insertSetting = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
  insertSetting.run("theme", JSON.stringify({
    primary: "#fdf2f8", // blush pink
    accent: "#fbcfe8",
    text: "#1f2937",
    fontSans: "Inter",
    fontSerif: "Playfair Display"
  }));
  insertSetting.run("site_name", "All.Oh.Moon");
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  app.get("/api/products", (req, res) => {
    const products = db.prepare(`
      SELECT p.*, c.name as category_name 
      FROM products p 
      JOIN categories c ON p.category_id = c.id
    `).all();
    res.json(products.map((p: any) => ({
      ...p,
      images: JSON.parse(p.images),
      sizes: JSON.parse(p.sizes)
    })));
  });

  app.get("/api/products/:id", (req, res) => {
    const product = db.prepare(`
      SELECT p.*, c.name as category_name 
      FROM products p 
      JOIN categories c ON p.category_id = c.id
      WHERE p.id = ?
    `).get(req.params.id) as any;
    if (product) {
      res.json({
        ...product,
        images: JSON.parse(product.images),
        sizes: JSON.parse(product.sizes)
      });
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  });

  app.get("/api/categories", (req, res) => {
    const categories = db.prepare("SELECT * FROM categories").all();
    res.json(categories);
  });

  app.post("/api/bookings", (req, res) => {
    const { product_id, customer_name, customer_email, start_date, end_date, total_price } = req.body;
    const info = db.prepare(`
      INSERT INTO bookings (product_id, customer_name, customer_email, start_date, end_date, total_price)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(product_id, customer_name, customer_email, start_date, end_date, total_price);
    res.json({ id: info.lastInsertRowid });
  });

  app.get("/api/settings", (req, res) => {
    const settings = db.prepare("SELECT * FROM settings").all();
    const result: any = {};
    settings.forEach((s: any) => {
      try {
        result[s.key] = JSON.parse(s.value);
      } catch {
        result[s.key] = s.value;
      }
    });
    res.json(result);
  });

  app.post("/api/admin/products", (req, res) => {
    const { name, description, price_1d, price_3d, price_7d, category_id, images, sizes, fabric, is_featured } = req.body;
    const info = db.prepare(`
      INSERT INTO products (name, description, price_1d, price_3d, price_7d, category_id, images, sizes, fabric, is_featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(name, description, price_1d, price_3d, price_7d, category_id, JSON.stringify(images), JSON.stringify(sizes), fabric, is_featured ? 1 : 0);
    res.json({ id: info.lastInsertRowid });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
