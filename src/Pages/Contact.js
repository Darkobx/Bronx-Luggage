import React, { useState } from "react";
import "../CSS/Contact.css";
import greenSet from "../Images/image.png"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [mapZoom, setMapZoom] = useState(14);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Bronx Contact Submission:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  const luggageProducts = [
    {
      id: 1,
      img: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=300&q=80",
      alt: "Aluminium Hard-shell",
    },
    {
      id: 2,
      img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=300&q=80",
      alt: "Classic Charcoal",
    },
    {
      id: 3,
      img: greenSet,
      alt: "Sage Green Set",
    },
  ];

  return (
    <div className="contact-page">

      {/* HEADER */}
      <div className="contact-header">
        <h1>GET IN TOUCH</h1>
        <p>
          Questions about our durable, bold, luxury-inspired luggage? Use the
          form below.
        </p>
      </div>

      {/* MAIN GRID */}
      <div className="contact-grid">

        {/* LEFT PANEL */}
        <div className="left-panel">

          <div className="contact-info">
            <div>
              <span>📞</span>
              <h4>Phone</h4>
              <p>+123 455-7899</p>
            </div>

            <div>
              <span>✉️</span>
              <h4>Email</h4>
              <p>email@bronx.com</p>
            </div>

            <div>
              <span>📍</span>
              <h4>Location</h4>
              <p>Bronx, NN</p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <div className="right-panel">

          {submitted ? (
            <div className="success-box">
              <div className="plane">✈️</div>
              <h3>Safe Travels!</h3>
              <p>Your message has been sent successfully.</p>

              <button onClick={() => setSubmitted(false)}>
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">

              <input
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
              />

              <button type="submit">SEND MESSAGE</button>
            </form>
          )}
        </div>
      </div>

      {/* MAP */}
      <div className="map-section">
        <h3>Find Our Flagship Showroom</h3>
        <p>Stop by to test our luxury hardshell models in person.</p>

        <div className="map-box">

          <div className="map-grid" />

          <div className="map-pin">
            📍
            <div className="pin-label">
              <strong>Bronx HQ</strong>
              742 Luxury Blvd
            </div>
          </div>

          <div className="map-controls">
            <p>MAP CONTROLS</p>
            <span>Zoom: {mapZoom}</span>

            <button onClick={() => setMapZoom((z) => Math.min(z + 1, 18))}>
              +
            </button>
            <button onClick={() => setMapZoom((z) => Math.max(z - 1, 10))}>
              -
            </button>
          </div>

          <a
            className="map-link"
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
          >
            🚀 Open in Google Maps
          </a>
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="fleet-section">
        <h3>The Bronx Fleet Collection</h3>

        <div className="fleet-grid">
          {luggageProducts.map((item) => (
            <div key={item.id} className="fleet-card">
              <img src={item.img} alt={item.alt} />
              <p>{item.alt}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}