const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-badge">🔥 Transform Your Life Today</div>

        <h1 className="hero-title">
          Build Your <span className="highlight">Perfect Body</span> With Us
        </h1>

        <p className="hero-subtitle">
          Join the ultimate fitness experience with state-of-the-art equipment,
          expert trainers, and a community that pushes you to be your best.
        </p>

        <div className="hero-buttons">
          <a href="#packages" className="btn btn-primary">
            View Packages →
          </a>
          <a href="#location" className="btn btn-secondary">
            📍 Find Us
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <div className="stat-number">500+</div>
            <div className="stat-label">Active Members</div>
          </div>
          <div className="stat">
            <div className="stat-number">10+</div>
            <div className="stat-label">Expert Trainers</div>
          </div>
          <div className="stat">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Access Available</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
