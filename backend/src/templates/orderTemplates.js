const wrapper = (title, body) => `
  <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; background: #fffaf5; border: 1px solid #f0e4d9; border-radius: 14px; overflow: hidden;">
    <div style="padding: 24px; background: linear-gradient(120deg, #102a43, #1f6f8b); color: #ffffff;">
      <h2 style="margin: 0; font-size: 24px;">${title}</h2>
    </div>
    <div style="padding: 24px; color: #243b53; line-height: 1.6;">
      ${body}
    </div>
  </div>
`;

export const ownerOrderTemplate = ({ order, artwork }) => {
  const body = `
    <p>A new order has been placed on your art store.</p>
    <p><strong>Order ID:</strong> #${order.id}<br />
    <strong>Artwork:</strong> ${artwork.title}<br />
    <strong>Quantity:</strong> ${order.quantity}<br />
    <strong>Total:</strong> $${Number(order.total_price).toFixed(2)}</p>
    <p><strong>Customer Details</strong><br />
    ${order.customer_name}<br />
    ${order.customer_email}<br />
    ${order.customer_phone || "No phone provided"}<br />
    ${order.shipping_address}</p>
    ${order.notes ? `<p><strong>Notes:</strong> ${order.notes}</p>` : ""}
  `;

  return wrapper("New Artwork Order", body);
};

export const customerOrderTemplate = ({ order, artwork }) => {
  const body = `
    <p>Hi ${order.customer_name},</p>
    <p>Thank you for your purchase. Your order is confirmed and we will contact you shortly.</p>
    <p><strong>Order ID:</strong> #${order.id}<br />
    <strong>Artwork:</strong> ${artwork.title}<br />
    <strong>Quantity:</strong> ${order.quantity}<br />
    <strong>Total:</strong> $${Number(order.total_price).toFixed(2)}</p>
    <p>This message confirms that your order was received successfully.</p>
  `;

  return wrapper("Your Order Is Confirmed", body);
};
