const FloatingButtons = () => {
  // Update these with actual phone numbers
  const phoneNumber = '+919876543210';
  const whatsappNumber = '919876543210';
  const whatsappMessage = encodeURIComponent(
    'Hi! I am interested in joining PowerGym. Please share more details.'
  );

  return (
    <div className="floating-buttons">
      <a
        href={`tel:${phoneNumber}`}
        className="floating-btn call"
        aria-label="Call us"
        title="Call us"
      >
        📞
      </a>
      <a
        href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
        className="floating-btn whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        💬
      </a>
    </div>
  );
};

export default FloatingButtons;
