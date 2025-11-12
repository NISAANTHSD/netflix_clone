import React from 'react';
import './Footer.css';

const HeroFooter = () => {
  return (
    <div className="hf-container">
      <section className="hf-hero">
        <div className="hf-hero-content">
          <h1 className="hf-heading">
            Gain Access to unlimited<br/>
            movies, TV shows, and more.
          </h1>
          <div className="hf-input-group">
            <input
              type="email"
              placeholder="Your Email Address"
              className="hf-email-input"
            />
            <button className="hf-get-started">
              GET STARTED
            </button>
          </div>
        </div>
      </section>

      <footer className="hf-footer">
        <div className="hf-footer-top">
          <h2 className="hf-logo">NETFLIX</h2>
          <span className="hf-region">Netflix Nigeria</span>
        </div>
        <div className="hf-footer-links">
          <div className="hf-column">
            <h3>Explore</h3>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Account</a></li>
              <li><a href="#">Ways to Watch</a></li>
              <li><a href="#">Only on Netflix</a></li>
            </ul>
          </div>
          <div className="hf-column">
            <h3>Legal</h3>
            <ul>
              <li><a href="#">Cookie Preferences</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
              <li><a href="#">Gift Card Terms</a></li>
              <li><a href="#">Legal Notices</a></li>
              <li><a href="#">Corporate Information</a></li>
            </ul>
          </div>
          <div className="hf-column">
            <h3>Support</h3>
            <ul>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Speed Test</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Jobs</a></li>
              <li><a href="#">Media Center</a></li>
              <li><a href="#">Investor Relations</a></li>
            </ul>
          </div>
        </div>
        <div className="hf-footer-bottom">
          <span>© Netflix Nigeria</span>
        </div>
      </footer>
    </div>
  );
};

export default HeroFooter;
