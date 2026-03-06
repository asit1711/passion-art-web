import { env } from "../config/env.js";
import { getClient } from "../config/db.js";
import { sendEmail } from "../services/emailService.js";
import { customerOrderTemplate, ownerOrderTemplate } from "../templates/orderTemplates.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const placeOrder = asyncHandler(async (req, res) => {
  const {
    artworkId,
    customerName,
    customerEmail,
    customerPhone,
    shippingAddress,
    quantity = 1,
    notes
  } = req.body;

  const parsedArtworkId = Number(artworkId);
  const parsedQuantity = Number(quantity);

  if (!parsedArtworkId || !customerName || !customerEmail || !shippingAddress) {
    return res.status(400).json({ message: "Missing required order fields." });
  }

  if (!Number.isInteger(parsedQuantity) || parsedQuantity <= 0) {
    return res.status(400).json({ message: "Quantity must be a positive integer." });
  }

  const client = await getClient();

  try {
    await client.query("BEGIN");

    const artworkResult = await client.query(
      `
        SELECT id, title, price, stock
        FROM artworks
        WHERE id = $1 AND is_active = TRUE
        FOR UPDATE
      `,
      [parsedArtworkId]
    );

    if (artworkResult.rowCount === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Artwork not found or unavailable." });
    }

    const artwork = artworkResult.rows[0];

    if (artwork.stock < parsedQuantity) {
      await client.query("ROLLBACK");
      return res.status(400).json({ message: "Not enough stock available." });
    }

    const unitPrice = Number(artwork.price);
    const totalPrice = unitPrice * parsedQuantity;

    const orderResult = await client.query(
      `
        INSERT INTO orders (
          artwork_id,
          customer_name,
          customer_email,
          customer_phone,
          shipping_address,
          quantity,
          unit_price,
          total_price,
          status,
          notes
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,'pending',$9)
        RETURNING *
      `,
      [
        parsedArtworkId,
        customerName,
        customerEmail,
        customerPhone || "",
        shippingAddress,
        parsedQuantity,
        unitPrice,
        totalPrice,
        notes || ""
      ]
    );

    await client.query(
      `
        UPDATE artworks
        SET stock = stock - $1,
            updated_at = NOW()
        WHERE id = $2
      `,
      [parsedQuantity, parsedArtworkId]
    );

    await client.query("COMMIT");

    const order = orderResult.rows[0];

    const ownerSubject = `New artwork order #${order.id}`;
    const customerSubject = `Order confirmation #${order.id}`;

    await Promise.allSettled([
      sendEmail({
        to: env.ownerEmail,
        subject: ownerSubject,
        html: ownerOrderTemplate({ order, artwork }),
        text: `New order #${order.id} for ${artwork.title}`
      }),
      sendEmail({
        to: customerEmail,
        subject: customerSubject,
        html: customerOrderTemplate({ order, artwork }),
        text: `Your order #${order.id} has been received.`
      })
    ]);

    return res.status(201).json({
      message: "Order placed successfully.",
      order: {
        id: order.id,
        artworkTitle: artwork.title,
        quantity: order.quantity,
        totalPrice: order.total_price,
        status: order.status
      }
    });
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
});
