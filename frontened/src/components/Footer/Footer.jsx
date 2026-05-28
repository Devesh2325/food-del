import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets/frontend_assets/assets";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
           <h1 className="footer-logo">Foodie-Frenzy</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Pariatur
            facere expedita officiis, voluptatum accusamus adipisci doloremque,
            mollitia amet, neque distinctio tempora debitis aspernatur? Optio.
          </p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>*1-234-456-7890</li>
                <li>contact@foodie-frenzy.com</li>
               
            </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        Copyright 2024 @ Foodie Frenzy.com - All Rights Reserved.
      </p>
    </div>
  );
};

export default Footer;
