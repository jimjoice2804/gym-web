import { useState } from 'react';

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  // Using placeholder images from Unsplash for gym photos
  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
      alt: 'Modern gym equipment',
      caption: 'State-of-the-art Equipment',
    },
    {
      url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
      alt: 'Weight training area',
      caption: 'Weight Training Zone',
    },
    {
      url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80',
      alt: 'Cardio section',
      caption: 'Cardio Section',
    },
    {
      url: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=800&q=80',
      alt: 'Personal training',
      caption: 'Personal Training',
    },
    {
      url: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80',
      alt: 'Group fitness class',
      caption: 'Group Classes',
    },
    {
      url: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&q=80',
      alt: 'Stretching area',
      caption: 'Stretching & Recovery',
    },
  ];

  const openLightbox = (index: number) => {
    setCurrentImage(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImage(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  };

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <h2 className="section-title">Our Facility</h2>
        <p className="section-subtitle">
          Take a tour of our world-class gym facilities and equipment
        </p>

        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="gallery-item"
              onClick={() => openLightbox(index)}
            >
              <img src={image.url} alt={image.alt} loading="lazy" />
              <div className="gallery-overlay">
                <span>{image.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <div
        className={`lightbox ${lightboxOpen ? 'active' : ''}`}
        onClick={closeLightbox}
      >
        <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
          <button className="lightbox-close" onClick={closeLightbox}>
            ✕
          </button>
          <button className="lightbox-nav lightbox-prev" onClick={prevImage}>
            ‹
          </button>
          <img
            src={galleryImages[currentImage]?.url}
            alt={galleryImages[currentImage]?.alt}
          />
          <button className="lightbox-nav lightbox-next" onClick={nextImage}>
            ›
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
