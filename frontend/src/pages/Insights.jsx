import React from "react";
import "./Insight.css";
import img1 from "../assets/sweet.jpg";
import img2 from "../assets/facemask.webp";
import img3 from "../assets/saffron-flower.webp";

const InsightPage = () => {
  return (
    <div className="insight-page">
      <div className="container hero-container">
        <h1>INSIGHT</h1>
        <p>In the delicate petals of saffron, tradition finds its fragrance, and life its vibrance.</p>
      </div>

      <div className="container benefits-container">
        <h2>The Secrets of the Crocus Sativus</h2>
            <p>Step into a world where history and luxury meet with our premium saffron collection. Cultivated with deep respect for its legendary qualities, each saffron thread tells a story of ancient royalty and offers the promise of vibrant culinary delights, radiant skin, and a touch of well-being magic.</p>
          </div>

      <div className="container uses-container">
        <div className="uses-grid">
          <div className="use-card">
            <img src={img1} alt="Culinary Use" />
            <h3>Culinary Mastery</h3>
            <p>Add a single thread of saffron to your dish, and the moment it touches your food, the air fills with a rich, honeyed aroma.</p>
          </div>
          <div className="use-card">
            <img src={img2} alt="Cosmetic Use" />
            <h3>Timeless Beauty</h3>
            <p>Saffron is cherished for its beauty-enhancing properties, helping reduce fine lines and wrinkles, improve skin texture, and impart a radiant glow.</p>
          </div>
          <div className="use-card">
            <img src={img3} alt="Health Use" />
            <h3>Holistic Well-Being</h3>
            <p>Saffron is celebrated for its remarkable health benefits, promoting mood enhancement, stress reduction, and digestive support.</p>
          </div>
        </div>
      </div>

      <div className="container testimonials-container">
        <h2>Quality and Tradition</h2>
        <p>Our premium saffron is the key to unlocking this ancient magic. Each thread is a result of meticulous hand-picking and drying processes, ensuring the highest quality and potency.</p>
      </div>

      <div className="container cta-container">
        <h2>Experience the Magic</h2>
        <p>Discover the golden threads that have woven their way through history and let saffron’s magic elevate your life in ways you've never imagined.</p>
      </div>

    </div>
  );
};

export default InsightPage;
