import { createContext, useState, useContext } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [Cart, setCart] = useState([]);

    const addToCart = (product) => {
        if (!Cart.some(item => item.id === product.id)) {
            // Add to cart with a default quantity of 1
            setCart([...Cart, { ...product, cartQuantity: 1 }]);
        }
    };

    const price = () => {
        return Cart.reduce((total, item) => {
            const priceVal = parseFloat(item.price?.replace(/[^0-9.]/g, '') || 0);
            return total + (priceVal * (item.cartQuantity || 1));
        }, 0).toFixed(2);
    };

    const removeFromCart = (product) => {
        setCart(Cart.filter((item) => item.id !== product.id));
    };

    const increaseQuantity = (productId) => {
        setCart(Cart.map(item =>
            item.id === productId ? { ...item, cartQuantity: item.cartQuantity + 1 } : item
        ));
    };

    const decreaseQuantity = (productId) => {
        setCart(Cart.map(item =>
            item.id === productId && item.cartQuantity > 1
                ? { ...item, cartQuantity: item.cartQuantity - 1 }
                : item
        ));
    };

    return (
        <CartContext.Provider value={{ Cart, setCart, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, price }}>
            {children}
        </CartContext.Provider>
    );
};
export const useCart = () => {
    return useContext(CartContext);
};