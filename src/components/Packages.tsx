const Packages = () => {
  const packages = [
    {
      name: 'Monthly',
      price: '₹1,500',
      period: '/month',
      icon: '⚡',
      features: [
        'Full gym access',
        'Locker room access',
        'Basic equipment training',
        'Fitness assessment',
      ],
      popular: false,
    },
    {
      name: 'Quarterly',
      price: '₹4,000',
      period: '/3 months',
      icon: '🔥',
      features: [
        'Everything in Monthly',
        'Personal trainer sessions (2/month)',
        'Nutrition guidance',
        'Group fitness classes',
        'Progress tracking',
      ],
      popular: true,
    },
    {
      name: 'Annual',
      price: '₹12,000',
      period: '/year',
      icon: '👑',
      features: [
        'Everything in Quarterly',
        'Unlimited trainer sessions',
        'Premium diet plan',
        'Body composition analysis',
        'Guest passes (6/year)',
        'Exclusive member events',
      ],
      popular: false,
    },
  ];

  return (
    <section id="packages" className="section packages">
      <div className="container">
        <h2 className="section-title">Membership Packages</h2>
        <p className="section-subtitle">
          Choose the perfect plan that fits your fitness goals and lifestyle
        </p>

        <div className="timing-info">
          <div className="timing-item">
            <span className="timing-icon">🌅</span>
            <div className="timing-details">
              <h4>Morning Session</h4>
              <p>5:00 AM - 11:00 AM</p>
            </div>
          </div>
          <div className="timing-item">
            <span className="timing-icon">🌇</span>
            <div className="timing-details">
              <h4>Evening Session</h4>
              <p>4:00 PM - 10:00 PM</p>
            </div>
          </div>
          <div className="timing-item">
            <span className="timing-icon">📅</span>
            <div className="timing-details">
              <h4>Working Days</h4>
              <p>Monday - Saturday</p>
            </div>
          </div>
        </div>

        <div className="packages-grid">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`package-card ${pkg.popular ? 'popular' : ''}`}
            >
              {pkg.popular && (
                <span className="popular-badge">Most Popular</span>
              )}
              <div className="package-icon">{pkg.icon}</div>
              <h3 className="package-name">{pkg.name}</h3>
              <div className="package-price">
                {pkg.price}
                <span>{pkg.period}</span>
              </div>
              <ul className="package-features">
                {pkg.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <a href="#location" className="btn btn-primary package-btn">
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
