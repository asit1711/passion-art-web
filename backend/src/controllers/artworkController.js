import { query } from "../config/db.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listArtworks = asyncHandler(async (req, res) => {
  const { category, q } = req.query;

  const conditions = ["is_active = TRUE"];
  const values = [];

  if (category && category.toLowerCase() !== "all") {
    values.push(category);
    conditions.push(`LOWER(category) = LOWER($${values.length})`);
  }

  if (q) {
    values.push(`%${q}%`);
    conditions.push(`(title ILIKE $${values.length} OR description ILIKE $${values.length} OR medium ILIKE $${values.length})`);
  }

  const result = await query(
    `
      SELECT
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
      FROM artworks
      WHERE ${conditions.join(" AND ")}
      ORDER BY created_at DESC
    `,
    values
  );

  res.json({ artworks: result.rows });
});

export const getArtworkById = asyncHandler(async (req, res) => {
  const artworkId = Number(req.params.id);

  if (!Number.isInteger(artworkId)) {
    return res.status(400).json({ message: "Invalid artwork id." });
  }

  const result = await query(
    `
      SELECT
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
      FROM artworks
      WHERE id = $1 AND is_active = TRUE
      LIMIT 1
    `,
    [artworkId]
  );

  if (result.rowCount === 0) {
    return res.status(404).json({ message: "Artwork not found." });
  }

  return res.json({ artwork: result.rows[0] });
});
