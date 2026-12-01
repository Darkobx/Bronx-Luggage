import React, {createContext, useState} from 'react';
export const CartContext = createContext();

export const CartProvider = ({children}) => {
    const [cartItems, setCartItems] = useState([]);
    // Function to add an item to the cart
    const addToCart = (product) => {
        const existingItem = cartItems.find((item) => item.name === product.name);
        if (existingItem) {
            setCartItems(cartItems.map((item) => 
            item.name === product.name ? {...item, quantity: item.quantity + 1} : item
            ));
        } else {
            setCartItems([...cartItems, {...product, quantity: 1}]);
        }
    };
    // Function to remove an item from the cart
    const removeFromCart = (productName) => {
        setCartItems(cartItems.filter((item) => item.name !== productName));
    };
    return (
        <CartContext.Provider value={{cartItems, addToCart, removeFromCart}}>
            {children}
        </CartContext.Provider>
    );
};
    