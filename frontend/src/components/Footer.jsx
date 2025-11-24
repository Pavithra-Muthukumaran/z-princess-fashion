import React from "react";
import {
  FaFacebookF,
  FaWhatsapp,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <h2 className="footer-title">Z PRINCESS SAFFRON</h2>

      <hr className="footer-line" />

      <div className="footer-content">
        <div className="footer-column">
          <p>CONTACT</p>
          <p>ABOUT</p>
        </div>

        <div className="footer-column">
          <p>TERMS AND CONDITION</p>
          <p>PRIVACY POLICY</p>
          <p>CORPORATE ESSENTIALS</p>
        </div>

        <div className="footer-column">
          <p>REFUND POLICY</p>
          <p>SHIPPING POLICY</p>
          <p>FAQ</p>
        </div>

        <div className="footer-social">
          <FaFacebookF />
          <FaWhatsapp />
          <FaInstagram />
          <MdEmail />
          <FaLinkedinIn />
        </div>
      </div>

      <hr className="footer-line" />
    </footer>
  );
};

export default Footer;
