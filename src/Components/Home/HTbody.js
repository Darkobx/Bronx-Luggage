import luggage1 from "../../Images/luggage 9.avif.mp4";
import luggage2 from "../../Images/luggage 10.avif.mp4";
import luggage3 from "../../Images/luggage 11.avif.mp4";
import "../../CSS/HTbody.css";
import {Link} from "react-router-dom";
export default function HTbody(){
 const videos=[luggage1,luggage2,luggage3];
 return <section className="home-hero"><div className="hero-media" aria-label="Bronx luggage collection">
 {videos.map((video,index)=><video key={video} src={video} className={`hero-video hero-video-${index+1}`} autoPlay muted loop playsInline preload="metadata" aria-hidden="true"/>)}
 </div><div className="hero-copy"><p className="hero-eyebrow">BRONX LUGGAGE · BUILT FOR THE JOURNEY</p>
 <h1>Bold, durable, and luxury-inspired luggage that moves with you — wherever ambition takes you.</h1>
 <p className="hero-promo">Semi-Annual Sale <strong>Up to 30% OFF</strong></p>
 <div className="hero-actions"><Link to="/about" className="hero-button hero-button-secondary">Discover More</Link><Link to="/shop" className="hero-button hero-button-primary">Shop Now</Link></div></div></section>;
}
