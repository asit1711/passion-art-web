import { useMemo, useState } from "react";
import api from "../utils/api";
import { formatPrice } from "../utils/format";

const initialState = {
  customerName: "",
  customerEmail: "",
  customerPhone: "",
  shippingAddress: "",
  quantity: 1,
  notes: ""
};

const OrderModal = ({ artwork, open, onClose }) => {
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const totalPrice = useMemo(() => {
    const price = Number(artwork?.price || 0);
    const quantity = Number(form.quantity || 0);
    return price * quantity;
  }, [artwork?.price, form.quantity]);

  if (!open || !artwork) return null;

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetAndClose = () => {
    setForm(initialState);
    setError("");
    setSuccess("");
    onClose();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const payload = {
        artworkId: artwork.id,
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        customerPhone: form.customerPhone,
        shippingAddress: form.shippingAddress,
        quantity: Number(form.quantity),
        notes: form.notes
      };

      const response = await api.post("/orders", payload);
      setSuccess(response.data.message || "Order placed successfully.");
      setForm(initialState);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3>Order: {artwork.title}</h3>
          <button type="button" className="icon-btn" onClick={resetAndClose}>
            x
          </button>
        </div>

        <p className="modal-price">Unit Price: {formatPrice(artwork.price)}</p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input name="customerName" value={form.customerName} onChange={onChange} required />
          </label>

          <label>
            Email
            <input type="email" name="customerEmail" value={form.customerEmail} onChange={onChange} required />
          </label>

          <label>
            Phone
            <input name="customerPhone" value={form.customerPhone} onChange={onChange} />
          </label>

          <label>
            Quantity
            <input
              type="number"
              min="1"
              max={artwork.stock}
              name="quantity"
              value={form.quantity}
              onChange={onChange}
              required
            />
          </label>

          <label className="full-width">
            Shipping Address
            <textarea
              name="shippingAddress"
              value={form.shippingAddress}
              onChange={onChange}
              rows="3"
              required
            />
          </label>

          <label className="full-width">
            Notes
            <textarea name="notes" value={form.notes} onChange={onChange} rows="2" />
          </label>

          <div className="order-total full-width">
            <span>Total</span>
            <strong>{formatPrice(totalPrice)}</strong>
          </div>

          {error ? <p className="error-text full-width">{error}</p> : null}
          {success ? <p className="success-text full-width">{success}</p> : null}

          <button type="submit" className="btn-primary full-width" disabled={submitting}>
            {submitting ? "Submitting..." : "Confirm Order"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;
