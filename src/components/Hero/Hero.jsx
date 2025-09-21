import { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const heroImages = [
    "https://images.unsplash.com/photo-1542362567-b07e54358753?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        {heroImages.map((image, index) => (
          <div 
            key={index}
            className={`hero-bg-image ${index === currentImage ? 'active' : ''}`}
            style={{ backgroundImage: `url(${image})` }}
          ></div>
        ))}
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-text">
          {/* <h6 className="hero-pre-title">Premium Automotive Excellence</h6> */}
          <h1 className="hero-title">
            Experience <span>Luxury</span> Redefined
          </h1>
          <p className="hero-description">
            Discover our exclusive collection of premium vehicles, meticulously crafted for those who demand perfection. Elevate your driving experience with unparalleled performance and sophistication.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">
              Explore Collection
              <span className="btn-icon">→</span>
            </button>
            <button className="btn btn-secondary">
              <span className="btn-play">▶</span>
              Watch Video
            </button>
          </div>
          
          <div className="hero-stats">
            <div className="stat">
              <h4>250+</h4>
              <p>Premium Vehicles</p>
            </div>
            <div className="stat">
              <h4>98%</h4>
              <p>Client Satisfaction</p>
            </div>
            <div className="stat">
              <h4>15+</h4>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="main-car">
            <img 
              src={heroImages[currentImage]} 
              alt="Luxury Car" 
              className="car-image"
            />
          </div>
          
          <div className="image-indicators">
            {heroImages.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentImage ? 'active' : ''}`}
                onClick={() => setCurrentImage(index)}
              ></button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="scroll-down">
        <div className="scroll-line"></div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;