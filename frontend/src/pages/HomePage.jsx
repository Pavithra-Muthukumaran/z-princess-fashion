import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import img1 from "../assets/1.webp";
import img2 from "../assets/2.webp";
import img3 from "../assets/3.webp";
import img4 from "../assets/4.webp";
import img5 from "../assets/5.webp";
import "./Home.css";

const HomePage = () => {
  const images = [img1, img2, img3, img4, img5];
  const [current, setCurrent] = useState(0);
  const [showGallery, setShowGallery] = useState(false);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  // Image slider effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Navigate to About Us page
  const handleHeroDiscover = () => {
    navigate("/about-us"); // Direct navigation to About Us page
  };

  // Show gallery in Feature Container
  const handleContainerDiscover = () => {
    setShowGallery(true);
  };

  // Newsletter subscription handler
  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Subscribed with ${email}`);
    setEmail("");
  };

  return (
    <div className="home-page">
      {/* Hero Container */}
      <div className="container hero-container">
        <div
          className="slider-blur"
          style={{ backgroundImage: `url(${images[current]})` }}
        ></div>
        <div className="hero-content">
          <h1>Z PRINCESS SAFFRON</h1>
          <p>World's Finest Saffron</p>
          <button onClick={handleHeroDiscover}>DISCOVER NOW</button>
        </div>
      </div>

      {/* Feature Container */}
      <div className="container feature-container" id="container-2">
        <h2>OUR PRODUCTS</h2>
        <button className="discover-btn" onClick={handleContainerDiscover}>
          DISCOVER NOW
        </button>
        {showGallery && (
          <div className="gallery">
            {images.map((img, index) => (
              <img key={index} src={img} alt={`Gallery ${index + 1}`} />
            ))}
          </div>
        )}
      </div>

      {/* CTA Container */}
      <div className="container cta-container">
        <h2>WHAT SET US APART</h2>
        <div className="columns">
          <div className="column">
            <h3>Transparency</h3>
            <p>
              We provide detailed information about the origin and processing of our saffron, so you know exactly what you're buying.
            </p>
          </div>
          <div className="column">
            <h3>Innovation</h3>
            <p>
              We continuously explore new ways to enhance the quality and usability of our saffron, ensuring we stay ahead of the market.
            </p>
          </div>
          <div className="column">
            <h3>Passion</h3>
            <p>
              Our passion for saffron drives us to maintain the highest standards and share this incredible spice with the world.
            </p>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="newsletter">
          <h3>Subscribe to Our Newsletter</h3>
          <form onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
