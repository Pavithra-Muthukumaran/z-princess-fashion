import React from "react";
import "./Kashmiri.css";
import saffronImg from "../assets/cultivation.webp";
import beauty from "../assets/beauty.webp";
import medical from "../assets/medical.jpg";
import ice from "../assets/ice.jpg";


const KashmiriPage = () => {
  return (
    <div className="kashmiri-page">

      <div className="container hero-container">
        <h1>KASHMIR SAFFRON</h1>
        <h4>The Golden Essence of the Himalayas</h4>
        <p>Nestled in the heart of the enchanting Kashmir Valley, Kashmiri saffron is a treasure of unparalleled beauty and potency. Known for its deep crimson threads, this "Red Gold" is celebrated worldwide for its rich flavor, vibrant color, and remarkable medicinal properties. Each thread of Kashmiri saffron is a testament to the fertile soils and pristine climate of the Himalayan region, where it is meticulously hand-harvested to ensure the highest quality.</p>
      </div>
   
<div className="container features-container">
  <div className="feature-row">
    <img src={saffronImg} alt="Kashmiri Saffron" />
    <div className="feature-content">
      <h2>Cultivation and Harvesting</h2>
      <p>The cultivation of Kashmiri saffron is an art passed down through generations. The saffron crocus blooms for a short period in the autumn, and each flower must be hand-picked at dawn to preserve its delicate stigmas. These stigmas are then carefully dried to produce the saffron threads that are prized for their potency and purity. The labor-intensive process and the limited geographical area where it can be grown contribute to its rarity and value.</p>
    </div>
  </div>

  <div className="feature-row reverse">
    <img src={beauty} alt="Traditional Cultivation" />
    <div className="feature-content">
      <h2>Beauty and Wellness</h2>
      <p>Beyond the kitchen, Kashmiri saffron is a revered component in luxurious beauty rituals. Its high antioxidant content makes it a powerful ally in skincare, capable of brightening and rejuvenating the skin. Used in face masks, creams, and serums, saffron helps to diminish dark spots, even out skin tone, and impart a radiant glow. The benefits of saffron in beauty treatments have been cherished since ancient times, with royal families using it to maintain their timeless allure.</p>
    </div>
  </div>

  <div className="feature-row">
    <img src={medical} alt="Kashmiri Saffron" />
    <div className="feature-content">
      <h2>Medicinal Marvel</h2>
      <p>Kashmiri saffron is not just a culinary and cosmetic wonder; it is also celebrated for its medicinal properties. Rich in antioxidants, vitamins, and minerals, saffron has been used in traditional medicine to boost overall health. It is known to improve digestion, support heart health, and enhance mood. Studies have shown that saffron may help alleviate symptoms of depression and anxiety, making it a natural remedy for mental well-being. Its anti-inflammatory and antibacterial properties further contribute to its status as a holistic health booster.</p>
    </div>
  </div>

  <div className="feature-row reverse">
    <img src={ice} alt="Traditional Cultivation" />
    <div className="feature-content">
      <h2>A Culinary Gem</h2>
      <p>Kashmiri saffron’s high crocin content not only enhances dishes with its unique aroma but also imbues them with a brilliant golden hue. When added to biryanis, pilafs, and stews, it elevates these dishes to a new level of culinary excellence, providing a depth of flavor that is both robust and delicate. Desserts, too, are transformed by its presence, from the creamy richness of saffron-infused ice creams to the delicate sweetness of traditional Indian sweets like kheer and gulab jamun. The versatility of Kashmiri saffron in the kitchen makes it a beloved ingredient among chefs and home cooks alike.</p>
    </div>
  </div>

  <div className="feature-row">
    <img src={saffronImg} alt="Kashmiri Saffron" />
    <div className="feature-content">
      <h2>The Essence of Opulence</h2>
      <p>Kashmiri saffron epitomizes opulence and wellness. Whether enhancing the flavors of a gourmet dish, adding a golden touch to desserts, or revitalizing the skin, this golden essence from the Himalayas offers a touch of luxury and a myriad of benefits. It is more than just a spice; it is a symbol of tradition, quality, and the timeless beauty of nature. Embrace the magic of Kashmiri saffron and let its rich heritage and exceptional qualities elevate your culinary, beauty, and wellness routines. Experience the golden essence of the Himalayas and discover why this exquisite spice is cherished around the world.</p>
    </div>
  </div>
</div>


    </div>
  );
};

export default KashmiriPage;
