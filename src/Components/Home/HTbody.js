import { useState, useEffect, useRef } from "react";
import luggage1 from "../../Images/luggage 9.avif.mp4";
import luggage2 from "../../Images/luggage 10.avif.mp4";
import luggage3 from "../../Images/luggage 11.avif.mp4";
import htcss from "../../CSS/HTbody.css";


const HTbody = () => {
  return (
    <div style={styles.htDisplay}>
      {/* Placeholder for Home Page content */}
      <div style={styles.photoStack}>
        <img src={luggage1} alt="Luggage 1" style={{ ...styles.commonImage, ...styles.hImage1 }} />
        <img src={luggage2} alt="Luggage 2" style={{ ...styles.commonImage, ...styles.hImage2 }} />
        <img src={luggage3} alt="Luggage 3" style={{ ...styles.commonImage, ...styles.hImage3 }} />
      </div>

      <div style={styles.bodyText}>
        {/*Body Text */}
        <h1 style={styles.msText}> Bold, durable, and luxury-inspired luggage that moves with you-whereever ambition takes you.</h1>
        <h1 style={styles.sText}> Semi-Annual Sale Up to 30% OFF </h1>
        <div style={styles.buttStyle}>
          <button style={styles.discoverBtn}>Discover More </button>
          <button style={styles.shopNowBtn}>Shop Now </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  // General Layout Styles
  htDisplay: {
    display: "flex",
    flexDirection: "row",
    height: "400px",
  },

  //Image Stack Styles 
  photoStack: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start", // FIX: "left" is not valid
    gap: "20px",
    padding: "40px 0",
    marginLeft: "80px",
  },

  commonImage: {
    borderRadius: "15px", // ✨ smooth luxury edges
    boxShadow: "0 8px 20px rgba(0,0,0,0.25)", // ✨ depth
    objectFit: "cover",
  },

  hImage1: {
    position: "relative",
    zIndex: 1,
    width: "290px",
    height: "200px",
  },

  hImage2: {
    position: "relative",
    marginLeft: "200px",
    marginTop: "-70px",
    zIndex: 3,
    width: "290px",
    height: "200px",
  },

  hImage3: {
    position: "relative",
    marginLeft: "-20px",
    marginTop: "-70px",
    zIndex: 2,
    width: "290px",
    height: "200px",
  },

  //Body Text Styles
  bodyText: {
    marginLeft: "100px",
    marginTop: "120px",
    maxWidth: "800px",
    gap: "40px",
    display: "flex",
    flexDirection: "column",
    fontFamily: "'Montserrat', sans-serif",
    color: "#FFF8E7", // deep wine text for contrast
  },

  msText: {
    fontSize: "30px",
    fontWeight: "700",
    color: "#5C1F26", // wine red
    marginBottom: "15px",
    lineHeight: "1.2",
    textAlign: "center",
    fontFamily: "'Playfair Display', serif"
  },

  sText: {
    fontSize: "20px",
    fontWeight: "500",
    color: "#5C1F26", // slightly darker wine tone
    marginBottom: "25px",
    letterSpacing: "0.5px",
    textAlign: "center",
    fontFamily: "'Playfair Display', serif"
  },

  buttStyle: {
    display: "flex",
    flexDirection: "row",
    gap: "15px",
    marginTop: "10px",
    marginLeft: "255px",
  },
  shopNowBtn: {
    background: "linear-gradient(135deg, #4A141B, #722F37)",
    color: "#FFF8E7",
    border: "none",
    padding: "12px 22px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "16px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.25)",
    transition: "0.3s ease",
  },
  discoverBtn: {
    background: "linear-gradient(135deg, #E1C465, #F5E6A7)",
    color: "#4A141B",
    border: "none",
    padding: "12px 22px",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "16px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
    transition: "0.3s ease",
  },


};

export default HTbody;