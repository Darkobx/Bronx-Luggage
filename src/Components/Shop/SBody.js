import {useContext,useState} from "react";
import {CartContext} from "../../Context/CartContext";
import "../../CSS/Shop.css";
import pinkp from "../../Images/pinkplush.png";
import crystalw from "../../Images/crystalwhite.png";
import noir from "../../Images/noir.png";
import violet from "../../Images/violet.png";
const products=[
{id:"metallo-8023",image:pinkp,name:"Bronx Travel Metallo 8023-65",category:"Plush Pink",metrics:"55 × 35 × 20 cm",price:"$1,500"},
{id:"voyager-4501",image:crystalw,name:"Bronx Elite Voyager 4501-55",category:"Beige White",metrics:"67 × 46 × 29 cm",price:"$2,300"},
{id:"monarch-5077",image:noir,name:"Bronx Monarch TravelPro 5077-60",category:"Midnight Black",metrics:"75 × 49 × 31 cm",price:"$3,100"},
{id:"metro-6615",image:violet,name:"Bronx Metro Leather 6615-70",category:"Burgundy",metrics:"70 × 46 × 29 cm",price:"$3,500"}];
export default function SBody(){
 const {addToCart}=useContext(CartContext);const [addedProduct,setAddedProduct]=useState("");
 const handleAdd=product=>{addToCart(product);setAddedProduct(product.id);window.setTimeout(()=>setAddedProduct(""),1600)};
 return <section className="shop"><p className="shop-title">Premium luggage. Ready to travel the world with you.</p>
 <div className="new-arrivals-section"><span className="new-arrivals-line" aria-hidden="true"/><div className="new-arrivals-content"><span className="new-arrivals-label">LATEST COLLECTION</span><h2>New Arrivals</h2><p>Discover pieces designed for every journey.</p></div></div>
 <div className="products-grid">{products.map(product=><article className="product-card" key={product.id}><div className="product-image-wrap"><img src={product.image} alt={product.name} className="product-image" loading="lazy"/></div>
 <div className="product-info"><h3>{product.name}</h3><p>{product.category}</p><p className="product-metrics">{product.metrics}</p><span className="product-price">{product.price}</span>
 <button className="cart-btn" type="button" onClick={()=>handleAdd(product)}>{addedProduct===product.id?"Added to Bag ✓":"Add to Bag"}</button></div></article>)}</div></section>;
}
