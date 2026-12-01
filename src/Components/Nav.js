import React,{useContext,useState} from "react";
import logo from "../Images/BRONX.png";
import {FaShoppingCart,FaSearch,FaBars,FaTimes} from "react-icons/fa";
import {Link,NavLink} from "react-router-dom";
import {CartContext} from "../Context/CartContext";
import "../CSS/Navbar.css";
export default function Navbar(){
 const [query,setQuery]=useState(""); const [menuOpen,setMenuOpen]=useState(false);
 const {cartItems}=useContext(CartContext); const cartCount=cartItems.reduce((n,item)=>n+item.quantity,0);
 const closeMenu=()=>setMenuOpen(false);
 const handleSearch=e=>{e.preventDefault();if(query.trim()) console.info("Bronx search query:",query.trim());};
 return <header className="site-header"><nav className="navbar" aria-label="Main navigation">
  <Link to="/" className="brand-link" aria-label="Bronx home" onClick={closeMenu}><img src={logo} alt="Bronx Luggage" className="navbar-logo"/></Link>
  <button className="menu-toggle" type="button" aria-label={menuOpen?"Close navigation menu":"Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={()=>setMenuOpen(v=>!v)}>{menuOpen?<FaTimes/>:<FaBars/>}</button>
  <div id="primary-navigation" className={`navbar-content${menuOpen?" is-open":""}`}>
   <div className="nav-links">{[["/","Home"],["/shop","Shop"],["/about","About"],["/contact","Contact Us"]].map(([to,label])=><NavLink key={to} to={to} end={to==="/"} className={({isActive})=>`nav-link${isActive?" active":""}`} onClick={closeMenu}>{label}</NavLink>)}</div>
   <form className="nav-search" role="search" onSubmit={handleSearch}><label className="visually-hidden" htmlFor="site-search">Search Bronx</label><input id="site-search" type="search" placeholder="Search..." value={query} onChange={e=>setQuery(e.target.value)}/><button type="submit" aria-label="Submit search"><FaSearch/></button></form>
   <Link to="/shop" className="cart-button" aria-label={`Shopping bag, ${cartCount} items`} onClick={closeMenu}><FaShoppingCart/><span>Bag</span>{cartCount>0&&<span className="cart-count">{cartCount}</span>}</Link>
  </div>
 </nav></header>;
}
