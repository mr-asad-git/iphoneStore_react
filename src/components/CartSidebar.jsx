import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from "../context/CartContext";

export const CartSidebar = ({ isOpen, onClose }) => {
    const { Cart, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

    const calculateTotal = () => {
        return Cart.reduce((total, item) => {
            const priceVal = parseFloat(item.price?.replace(/[^0-9.]/g, '') || 0);
            return total + (priceVal * (item.cartQuantity || 1));
        }, 0).toFixed(2);
    };

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
                    onClick={onClose}
                ></div>
            )}
            <div
                className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full">
                    <div className="flex justify-between items-center p-6 border-b border-gray-200">
                        <h2 className="font-[Poppins] font-[600] text-[20px] text-[#000]">Shopping Cart</h2>
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-black transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6">
                        <div className="flex flex-col gap-6">
                            {Cart.length > 0 ? Cart.map((item) => (
                                <div key={item.id} className="flex gap-4 pb-6 border-b border-gray-200">
                                    <div className="relative">
                                        <img
                                            src={item.image}
                                            className="w-[80px] h-[80px] object-contain bg-[var(--color-light-gray)] rounded-md p-2"
                                            alt={item.title}
                                        />
                                        <button onClick={() => removeFromCart(item)} className="absolute -top-2 -right-2 w-[20px] h-[20px] rounded-full bg-red-500 text-white text-[12px] flex justify-center items-center hover:bg-red-600">
                                            ×
                                        </button>
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <p className="font-[Poppins] font-[500] text-[14px] text-[#000] line-clamp-2">{item.title}</p>
                                            <p className="font-[Poppins] font-[400] text-[12px] text-gray-500 mt-1">
                                                {item.price}
                                            </p>
                                        </div>
                                        <div className="flex justify-between items-center mt-2">
                                            <div className="flex items-center gap-2 border border-gray-300 rounded-md">
                                                <button onClick={() => decreaseQuantity(item.id)} className="px-2 py-1 hover:bg-gray-100">-</button>
                                                <span className="px-2 font-[Poppins] text-[14px] min-w-[20px] text-center">{item.cartQuantity}</span>
                                                <button onClick={() => increaseQuantity(item.id)} className="px-2 py-1 hover:bg-gray-100">+</button>
                                            </div>
                                            <p className="font-[Poppins] font-[600] text-[16px] text-[var(--card-color)]">
                                                ${(parseFloat(item.price.replace(/[^0-9.]/g, '')) * item.cartQuantity).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="text-center py-10 font-[Poppins] text-gray-500">
                                    Your cart is empty.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Footer - Cart Total & Checkout */}
                    <div className="border-t border-gray-200 p-6 bg-gray-50">
                        <div className="flex flex-col gap-4">
                            {/* Subtotal */}
                            <div className="flex justify-between font-[Poppins]">
                                <p className="text-[14px] text-gray-600">Subtotal</p>
                                <p className="text-[16px] font-[600]">
                                    ${calculateTotal()}
                                </p>
                            </div>

                            {/* Shipping */}
                            <div className="flex justify-between font-[Poppins] pb-4 border-b border-gray-300">
                                <p className="text-[14px] text-gray-600">Shipping</p>
                                {Cart.length > 0 ? (
                                    <p className="text-[14px] text-green-600 font-[500]">Free</p>
                                ) : (
                                    <p className="text-[14px] text-green-600 font-[500]">N/A</p>
                                )}
                            </div>

                            {/* Total */}
                            <div className="flex justify-between font-[Poppins]">
                                <p className="text-[16px] font-[600]">Total</p>
                                <p className="text-[20px] font-[700] text-[var(--card-color)]">
                                    ${calculateTotal()}
                                </p>
                            </div>

                            {/* Checkout Button */}
                            <Link to="/checkout" onClick={onClose}>
                                <button className="w-full bg-[var(--card-color)] hover:bg-red-600 text-white font-[Poppins] font-[500] text-[16px] h-[56px] rounded-[4px] transition-colors duration-200">
                                    Proceed to Checkout
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
