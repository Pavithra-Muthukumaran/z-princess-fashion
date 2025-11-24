import React from "react";
import "./ChooseUs.css";
import saffron from "../assets/saffron-food.webp";
import facepack from "../assets/facepack.jpg";
import stress from "../assets/stress.jpg";
const WhyChoose = () => {
  return (
    <div className="choose-us-page">

      <div className="container hero-container">
        <h1>OUR SAFFRON</h1>
        <p>Discover what makes our saffron premium and unmatched in quality.</p>
      </div>

      <div className="container features-container">
        <h2>Unmatched Quality and Purity</h2>
          <p>Our saffron is celebrated for its vibrant color, rich flavor, and notable health benefits.</p>
          <br />
        <h2>Ethical and Sustainable Sourcing</h2>
            <p>We ensure fair compensation and support traditional farming methods while maintaining exceptional quality.</p>
          </div>

      <div className="container testimonials-container">
        <h2>Versatile Uses</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <img src={saffron} alt="" />
            <h2>Culinary Delights</h2>
            <p>Enhance flavors with our premium saffron.</p>
          </div>
          <div className="testimonial-card">
            <img src={facepack} alt="" />
            <h2>Radiant Glow</h2>
            <p>Boost skin health with antioxidant-rich saffron.</p>
          </div>
          <div className="testimonial-card">
            <img src={stress} alt="" />
            <h2>Balanced Living</h2>
            <p>Experience saffron's stress-relief benefits.</p>
          </div>
        </div>
      </div>

      <div className="container cta-container">
        <h2>Elevate Your Experience</h2>
        <p>Choose Z Princess Saffron for culinary, beauty, and wellness excellence.</p>
      </div>

    </div>
  );
};

export default WhyChoose;
