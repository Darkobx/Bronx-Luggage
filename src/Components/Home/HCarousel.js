import React from "react";
import lugD from "../../Images/luggage D.avif.mp4";
import lugB from "../../Images/luggage B.webp";
import lugG from "../../Images/luggage G.avif.mp4";
import lugA from "../../Images/Luggage A.avif.mp4";
import lugC from "../../Images/Luggage C.avif.mp4";
import lugE from "../../Images/Luggage E.avif.mp4";
import lugF from "../../Images/Luggage F.avif.mp4";
import "../../CSS/Carousel.css";
const items=[{src:lugB,type:"image",alt:"Bronx luggage collection"},{src:lugG,type:"video",alt:"Bronx luggage detail"},{src:lugF,type:"video",alt:"Bronx luggage detail"},{src:lugE,type:"video",alt:"Bronx luggage detail"},{src:lugD,type:"video",alt:"Bronx luggage detail"},{src:lugA,type:"video",alt:"Bronx luggage detail"},{src:lugC,type:"video",alt:"Bronx luggage detail"}];
function MediaItem({item}){return <div className="hcarousel-item">{item.type==="video"?<video className="hcarousel-image" src={item.src} autoPlay muted loop playsInline preload="metadata" aria-label={item.alt}/>:<img src={item.src} alt={item.alt} className="hcarousel-image" loading="lazy"/>}</div>}
export default function HCarousel(){return <section className="hcarousel" aria-label="Explore the Bronx collection"><div className="hcarousel-track">{items.map((item,i)=><MediaItem item={item} key={`${item.src}-${i}`}/ >)}{items.map((item,i)=><MediaItem item={item} key={`duplicate-${item.src}-${i}`}/>)}</div></section>}
