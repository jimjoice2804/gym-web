const GoogleMap = () => {
  // Using a sample location - update with actual gym coordinates
  const mapSrc =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5963377556085!2d77.59456081535866!3d12.93446771878439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15c8e5f8c0ab%3A0x7b7b5e3e0e4a1b7e!2sBangalore%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1703850000000!5m2!1sen!2sin';

  return (
    <section id="location" className="section map-section">
      <div className="container">
        <h2 className="section-title">Find Us</h2>
        <p className="section-subtitle">
          Visit our gym and start your fitness journey today
        </p>

        <div className="map-container">
          <div className="map-wrapper">
            <iframe
              src={mapSrc}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Gym Location"
            />
          </div>

          <div className="contact-info">
            <h3 className="contact-title">Contact Information</h3>

            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div className="contact-details">
                <h4>Address</h4>
                <p>
                  123 Fitness Street, MG Road
                  <br />
                  Bangalore, Karnataka 560001
                </p>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div className="contact-details">
                <h4>Phone</h4>
                <p>
                  <a href="tel:+919876543210">+91 98765 43210</a>
                </p>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <div className="contact-details">
                <h4>Email</h4>
                <p>
                  <a href="mailto:info@powergym.com">info@powergym.com</a>
                </p>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">⏰</span>
              <div className="contact-details">
                <h4>Working Hours</h4>
                <p>
                  Mon - Sat: 5:00 AM - 10:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleMap;
