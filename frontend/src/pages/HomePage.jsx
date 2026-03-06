import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ArtworkCard from "../components/ArtworkCard";
import OrderModal from "../components/OrderModal";
import api from "../utils/api";

const categories = ["All", "Painting", "Sketch", "Mixed Media", "Digital"];

const HomePage = () => {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  useEffect(() => {
    const fetchArtworks = async () => {
      setLoading(true);
      setError("");

      try {
        const params = {};
        if (selectedCategory !== "All") params.category = selectedCategory;
        if (searchText.trim()) params.q = searchText.trim();

        const response = await api.get("/artworks", { params });
        setArtworks(response.data.artworks || []);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load artworks now.");
      } finally {
        setLoading(false);
      }
    };

    fetchArtworks();
  }, [selectedCategory, searchText]);

  const availableCount = useMemo(() => artworks.filter((item) => Number(item.stock) > 0).length, [artworks]);

  return (
    <div>
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Original Collection 2026</p>
            <h1>Where emotion becomes brushstroke, and every frame tells a story.</h1>
            <p className="hero-copy">
              Discover curated paintings, sketches, and mixed media pieces. Each artwork is available for direct order,
              and custom commissions can be requested through our services.
            </p>
            <div className="hero-actions">
              <a href="#gallery" className="btn-primary">
                Explore Gallery
              </a>
              <Link to="/services" className="btn-secondary">
                Custom Services
              </Link>
            </div>
          </div>
          <aside className="hero-stat-panel">
            <div>
              <span>Live Artworks</span>
              <strong>{artworks.length}</strong>
            </div>
            <div>
              <span>Available Now</span>
              <strong>{availableCount}</strong>
            </div>
            <div>
              <span>Commission Slots</span>
              <strong>07</strong>
            </div>
          </aside>
        </div>
      </section>

      <section id="gallery" className="container section-pad">
        <div className="section-head">
          <div>
            <p className="eyebrow">Shop Art</p>
            <h2>Featured Artwork Collection</h2>
          </div>
        </div>

        <div className="gallery-toolbar">
          <input
            placeholder="Search by title, medium, or keyword"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
          <div className="pill-group">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`pill ${selectedCategory === category ? "active" : ""}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {loading ? <p className="state-message">Loading artworks...</p> : null}
        {error ? <p className="error-text">{error}</p> : null}

        {!loading && !error && artworks.length === 0 ? (
          <p className="state-message">No artworks matched your search.</p>
        ) : null}

        <div className="art-grid">
          {artworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} onOrderClick={setSelectedArtwork} />
          ))}
        </div>
      </section>

      <OrderModal artwork={selectedArtwork} open={Boolean(selectedArtwork)} onClose={() => setSelectedArtwork(null)} />
    </div>
  );
};

export default HomePage;
