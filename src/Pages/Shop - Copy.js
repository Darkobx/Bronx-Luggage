import SBody from "../Components/Shop/SBody";
import SHeader from "../Components/Shop/SHeader";
import shopcss from "../CSS/Shop.css";
import {useContext} from "react";
import { CartContext } from "../Context/CartContext";


export default function Shop() {
  const {cartItems, addToCart, removeFromCart} = useContext(CartContext);
  return (
    <div className="page">
      <SHeader></SHeader>
      <SBody></SBody>
    </div>
  );
}

