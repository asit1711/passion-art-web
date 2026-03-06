import { query } from "../config/db.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { slugify } from "../utils/slugify.js";

export const createArtwork = asyncHandler(async (req, res) => {
  const { title, description, category, medium, dimensions, price, stock = 1, isActive = true } = req.body;

  if (!title || !description || !category || !price) {
    return res.status(400).json({ message: "title, description, category, and price are required." });
  }

  const parsedPrice = Number(price);
  const parsedStock = Number(stock);
  if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
    return res.status(400).json({ message: "price must be a positive number." });
  }

  if (!Number.isInteger(parsedStock) || parsedStock < 0) {
    return res.status(400).json({ message: "stock must be an integer >= 0." });
  }

  const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";
  const slug = `${slugify(title)}-${Date.now().toString().slice(-6)}`;

  const result = await query(
    `
      INSERT INTO artworks (
        title,
        slug,
        description,
        category,
        medium,
        dimensions,
        price,
        stock,
        image_url,
        is_active
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
      RETURNING
        id,
        title,
        slug,
        description,
        category,
        medium,
        dimensions,
        price,
        stock,
        image_url AS "imageUrl",
        is_active AS "isActive",
        created_at AS "createdAt"
    `,
    [
      title,
      slug,
      description,
      category,
      medium || "",
      dimensions || "",
      parsedPrice,
      parsedStock,
      imageUrl,
      isActive === "false" ? false : Boolean(isActive)
    ]
  );

  res.status(201).json({
    message: "Artwork uploaded successfully.",
    artwork: result.rows[0]
  });
});

export const listOrders = asyncHandler(async (_req, res) => {
  const result = await query(
    `
      SELECT
        o.id,
        o.customer_name AS "customerName",
        o.customer_email AS "customerEmail",
        o.customer_phone AS "customerPhone",
        o.shipping_address AS "shippingAddress",
        o.quantity,
        o.unit_price AS "unitPrice",
        o.total_price AS "totalPrice",
        o.status,
        o.notes,
        o.created_at AS "createdAt",
        a.id AS "artworkId",
        a.title AS "artworkTitle"
      FROM orders o
      JOIN artworks a ON a.id = o.artwork_id
      ORDER BY o.created_at DESC
    `
  );

  res.json({ orders: result.rows });
});

export const listArtworksAdmin = asyncHandler(async (_req, res) => {
  const result = await query(
    `
      SELECT
        id,
        title,
        category,
        price,
        stock,
        is_active AS "isActive",
        created_at AS "createdAt"
      FROM artworks
      ORDER BY created_at DESC
    `
  );

  res.json({ artworks: result.rows });
});
