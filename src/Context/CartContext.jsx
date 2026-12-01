import React,{createContext,useState} from "react";
export const CartContext=createContext({cartItems:[],addToCart:()=>{},removeFromCart:()=>{}});
export function CartProvider({children}){
 const [cartItems,setCartItems]=useState([]);
 const addToCart=product=>setCartItems(current=>{
  const exists=current.find(item=>item.id===product.id||item.name===product.name);
  return exists?current.map(item=>(item.id===product.id||item.name===product.name)?{...item,quantity:item.quantity+1}:item):[...current,{...product,quantity:1}];
 });
 const removeFromCart=productId=>setCartItems(current=>current.filter(item=>item.id!==productId&&item.name!==productId));
 return <CartContext.Provider value={{cartItems,addToCart,removeFromCart}}>{children}</CartContext.Provider>;
}
