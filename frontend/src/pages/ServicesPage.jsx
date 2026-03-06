const services = [
  {
    title: "Custom Portrait Art",
    description: "Commission hand-crafted portraits from references with your preferred mood and style.",
    timeline: "Delivery in 2-4 weeks"
  },
  {
    title: "Interior Art Curation",
    description: "Get artwork sets curated to match your home, office, or hospitality interior narrative.",
    timeline: "1-week consultation"
  },
  {
    title: "Event Live Sketching",
    description: "Book on-site live sketch sessions for private gatherings, launches, and luxury events.",
    timeline: "Flexible session slots"
  }
];

const ServicesPage = () => (
  <section className="container section-pad">
    <div className="page-intro">
      <p className="eyebrow">Personalized Services</p>
      <h1>Art experiences designed around your story</h1>
      <p>
        Along with ready-to-purchase artworks, we offer personalized art services that turn your ideas into original
        pieces.
      </p>
    </div>

    <div className="services-grid">
      {services.map((service) => (
        <article key={service.title} className="service-card">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <span>{service.timeline}</span>
        </article>
      ))}
    </div>

    <div className="content-card service-cta">
      <h3>How commissioning works</h3>
      <p>1. Share your concept, references, and preferred size via the contact page.</p>
      <p>2. Receive pricing, draft direction, and timeline confirmation.</p>
      <p>3. Approve the concept and follow progress updates until final delivery.</p>
    </div>
  </section>
);

export default ServicesPage;
