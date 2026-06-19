import React from "react";
import "../CSS/About.css";

import heroImage from "../Images/about-hero.jpeg";
import founderImage from "../Images/founder.jpeg";
import ceoimage from "../Images/ceo.jpeg";
import cfoimage from "../Images/cfo.jpeg";

export default function About() {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <img src={heroImage} alt="Bronx Luggage" className="hero-image" />

        <div className="hero-overlay-light">
          <div className="hero-content">
            <h1>About Bronx Luggage</h1>
            <p className="hero-subtitle">Built for real journeys</p>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="about-us-section">
        <div className="about-container">
          <div className="about-text">
            <h2>Our Story</h2>
            <p>
              Bronx Luggage was born from a simple idea: every journey should start with a bag you can truly rely on.
              Whether you're heading to the office, catching a flight across continents, or going on a weekend adventure,
              your luggage should make life easier — not harder.
            </p>
            <p>
              In 2018, in Lagos, we started as a small family business. We were tired of cheap bags falling apart at the worst possible moments —
              ripped zippers, broken handles, and wheels that gave up halfway through a trip. So we decided to build something better.
            </p>
            <p>
              Today, Bronx is a proudly African brand loved by travelers across Nigeria, West Africa, and beyond.
              Every bag we make is designed with real life in mind — tough enough for dusty roads and busy airports,
              but still stylish enough to carry with pride.
            </p>
          </div>

          <div className="founder-image">
            <img src={founderImage} alt="Founder - Bronx Luggage" />
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER & OUR VALUES */}
      <section className="features-section">
        <div className="features-grid">
          <div className="feature-box">
            <h3>What We Offer</h3>
            <p>From daily commutes to big adventures, we’ve got you covered:</p>
            <ul>
              <li>Hard-shell and soft-shell suitcases</li>
              <li>Expandable carry-ons and checked bags</li>
              <li>Stylish duffel bags and laptop backpacks</li>
              <li>Adventure-ready backpacks and weekend bags</li>
            </ul>
          </div>

          <div className="feature-box">
            <h3>What We Stand For</h3>
            <p>At Bronx, these aren’t just words on a wall:</p>
            <ul>
              <li><strong>Durability</strong> — Bags that can survive African roads and international travel</li>
              <li><strong>Smart Design</strong> — Thoughtful details that actually solve problems</li>
              <li><strong>Real Value</strong> — Premium quality without the crazy prices</li>
              <li><strong>Longevity</strong> — We build bags meant to last for years, not months</li>
            </ul>
            <p className="closing-text">
              We don’t just make luggage. We help carry your stories, your ambitions, and your next adventure.
              Welcome to the Bronx family.
            </p>
          </div>
        </div>
      </section>

      {/* LEADERSHIP TEAM */}
      <section className="team-section">
        <h2 className="team-heading">Meet Our Leadership Team</h2>
        <div className="team-grid">

          <div className="team-card">
            <div className="team-image">
              <img src={founderImage} alt="Founder" />
            </div>
            <h3>Kevin S. Morgan</h3>
            <p className="role">Founder & Visionary</p>
            <p className="bio">
              The man who started it all in 2018. Passionate about creating products that Africans can be proud of.
            </p>
          </div>

          <div className="team-card">
            <div className="team-image">
              <img src={ceoimage} alt="CEO" />
            </div>
            <h3>Richard B. Shores</h3>
            <p className="role">Chief Executive Officer</p>
            <p className="bio">
              Leads our day-to-day operations and works hard to grow the brand while staying true to our roots.
            </p>
          </div>

          <div className="team-card">
            <div className="team-image">
              <img src={cfoimage} alt="CFO" />
            </div>
            <h3>Dominick N. Luther</h3>
            <p className="role">Chief Financial Officer</p>
            <p className="bio">
              Keeps us financially strong and focused on building a sustainable business for the long term.
            </p>
          </div>

        </div>
      </section>

      <div className="final-bar"></div>
    </div>
  );
}