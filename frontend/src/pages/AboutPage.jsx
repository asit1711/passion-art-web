const AboutPage = () => (
  <section className="container section-pad">
    <div className="page-intro">
      <p className="eyebrow">About The Artist</p>
      <h1>Meet the creator behind the collection</h1>
      <p>
        This section currently contains placeholder content and can be replaced with your real biography, exhibition
        history, achievements, and media features.
      </p>
    </div>

    <div className="content-grid">
      <article className="content-card">
        <h3>Artist Statement</h3>
        <p>
          I paint what words often fail to hold. My work explores memory, stillness, and movement through layered
          textures and expressive composition.
        </p>
        <p>
          Every piece starts from observation and ends in interpretation, inviting viewers to complete the story from
          their own perspective.
        </p>
      </article>

      <article className="content-card">
        <h3>Creative Journey</h3>
        <p>2016: Began independent studio practice and local gallery showcases.</p>
        <p>2019: Introduced custom portrait services for private collectors.</p>
        <p>2023: Expanded into mixed media and digital archival series.</p>
        <p>2026: Launching this online gallery for direct commissions and sales.</p>
      </article>
    </div>
  </section>
);

export default AboutPage;
