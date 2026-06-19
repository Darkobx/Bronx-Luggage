import shopcss from "../../CSS/Shop.css";
import pinkp from "../../Images/pinkplush.png";
import crystalw from "../../Images/crystalwhite.png";
import noir from "../../Images/noir.png";
import violet from "../../Images/violet.png";
import contactcss from "../../CSS/Contact.css";

const products = [
  {
    image: pinkp,
    name: "Bronx Travel Metallo 8023-65",
    category: "Plush Pink",
    metrics: "55 x 35 x 20 cm",
    price: "$1500",
  },

  {
    image: crystalw,
    name: "Bronx Elite Voyager 4501-55",
    category: "Beige White",
    metrics: "67 x 46 x 29 cm",
    price: "$2300",
  },
  {
    image: noir,
    name: "Bronx Monarch TravelPro 5077-60",
    category: "Midnight Black",
    metrics: "75 x 49 x 31 cm",
    price: "$3100",
  },
  {
    image: violet,
    name: "Bronx Metro Leather 6615-70",
    category: "Burgundy",
    metrics: "70 x 46 x 29 cm",
    price: "$3500"
  }
]


export default function SBody() {
  return (
    <div className="shop">
      <h6 className="shop-title">Premium Luggage. Ready to Travel the World with you</h6>

      <div className="new-arrivals-section">
        <div className="new-arrivals-line"></div>
        <div className="new-arrivals-content">
          <span className="new-arrivals-label">LATEST COLLECTION</span>

          <h2>New Arrivals</h2>

          <p>Our products have just arrived</p>
        </div>
      </div>
      <div className="products-grid">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />

            <div className="product-info">
              <h2>{product.name}</h2>
              <p>{product.category}</p>
              <p>{product.metrics}</p>
              <span>{product.price}</span>
              <button
                className="cart-btn"
                onClick={() => addToCart(product)}
              >
                Add To Cart
              </button>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}


