import { useEffect, useState } from "react";
import api from "../utils/api";
import { formatPrice } from "../utils/format";

const initialState = {
  title: "",
  description: "",
  category: "Painting",
  medium: "",
  dimensions: "",
  price: "",
  stock: "1",
  isActive: true,
  image: null
};

const AdminUploadPage = () => {
  const [adminKey, setAdminKey] = useState("");
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [loadingInventory, setLoadingInventory] = useState(false);
  const [inventory, setInventory] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchInventory = async (key) => {
    if (!key) return;

    setLoadingInventory(true);
    setError("");

    try {
      const response = await api.get("/admin/artworks", {
        headers: {
          "x-admin-key": key
        }
      });
      setInventory(response.data.artworks || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load inventory.");
    } finally {
      setLoadingInventory(false);
    }
  };

  useEffect(() => {
    if (!adminKey) {
      setInventory([]);
      return;
    }

    fetchInventory(adminKey);
  }, [adminKey]);

  const onFieldChange = (event) => {
    const { name, value, type, checked, files } = event.target;

    if (type === "file") {
      setForm((prev) => ({ ...prev, image: files[0] || null }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!adminKey) {
      setError("Enter the admin key to upload artworks.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("category", form.category);
      formData.append("medium", form.medium);
      formData.append("dimensions", form.dimensions);
      formData.append("price", form.price);
      formData.append("stock", form.stock);
      formData.append("isActive", String(form.isActive));
      if (form.image) formData.append("image", form.image);

      const response = await api.post("/admin/artworks", formData, {
        headers: {
          "x-admin-key": adminKey,
          "Content-Type": "multipart/form-data"
        }
      });

      setSuccess(response.data.message || "Artwork uploaded.");
      setForm(initialState);
      fetchInventory(adminKey);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Upload failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="container section-pad">
      <div className="page-intro">
        <p className="eyebrow">Artist Portal</p>
        <h1>Upload and publish new artwork</h1>
        <p>Use this admin area to add new products live to the homepage catalog.</p>
      </div>

      <div className="admin-layout">
        <form className="contact-form" onSubmit={handleUpload}>
          <label>
            Admin Key
            <input
              type="password"
              value={adminKey}
              onChange={(event) => setAdminKey(event.target.value)}
              placeholder="Enter x-admin-key"
              required
            />
          </label>

          <label>
            Title
            <input name="title" value={form.title} onChange={onFieldChange} required />
          </label>

          <label>
            Description
            <textarea name="description" rows="4" value={form.description} onChange={onFieldChange} required />
          </label>

          <label>
            Category
            <select name="category" value={form.category} onChange={onFieldChange}>
              <option>Painting</option>
              <option>Sketch</option>
              <option>Mixed Media</option>
              <option>Digital</option>
            </select>
          </label>

          <label>
            Medium
            <input name="medium" value={form.medium} onChange={onFieldChange} />
          </label>

          <label>
            Dimensions
            <input name="dimensions" value={form.dimensions} onChange={onFieldChange} placeholder="e.g. 24 x 36 in" />
          </label>

          <label>
            Price (USD)
            <input type="number" name="price" min="1" value={form.price} onChange={onFieldChange} required />
          </label>

          <label>
            Stock
            <input type="number" name="stock" min="0" value={form.stock} onChange={onFieldChange} required />
          </label>

          <label>
            Artwork Image
            <input type="file" accept="image/*" onChange={onFieldChange} />
          </label>

          <label className="checkbox-row">
            <input type="checkbox" name="isActive" checked={form.isActive} onChange={onFieldChange} />
            Publish immediately
          </label>

          {error ? <p className="error-text">{error}</p> : null}
          {success ? <p className="success-text">{success}</p> : null}

          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? "Uploading..." : "Upload Artwork"}
          </button>
        </form>

        <div className="content-card inventory-card">
          <h3>Current Inventory</h3>
          {!adminKey ? <p>Enter admin key to view inventory.</p> : null}
          {loadingInventory ? <p>Loading inventory...</p> : null}

          <div className="inventory-list">
            {inventory.map((item) => (
              <div key={item.id} className="inventory-item">
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.category}</p>
                </div>
                <div>
                  <p>{formatPrice(item.price)}</p>
                  <p>Stock: {item.stock}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminUploadPage;
