import { formatPrice, resolveImageUrl } from "../utils/format";

const ArtworkCard = ({ artwork, onOrderClick }) => {
  const outOfStock = Number(artwork.stock) <= 0;

  return (
    <article className="artwork-card">
      <div className="artwork-image-wrap">
        <img src={resolveImageUrl(artwork.imageUrl)} alt={artwork.title} className="artwork-image" />
      </div>
      <div className="artwork-content">
        <span className="artwork-badge">{artwork.category}</span>
        <h3>{artwork.title}</h3>
        <p>{artwork.description}</p>
        <div className="artwork-meta">
          <span>{artwork.medium || "Original"}</span>
          <span>{artwork.dimensions || "Custom Size"}</span>
        </div>
        <div className="artwork-footer">
          <strong>{formatPrice(artwork.price)}</strong>
          <button
            type="button"
            className="btn-primary"
            disabled={outOfStock}
            onClick={() => onOrderClick(artwork)}
          >
            {outOfStock ? "Out Of Stock" : "Order Now"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ArtworkCard;
