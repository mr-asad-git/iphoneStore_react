import React from 'react';
import { Link } from 'react-router-dom';
import products from '../mui/products';
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
const wishlist = "/assets/images/card/cardImages/wishlist.svg";
const view = "/assets/images/card/cardImages/view.svg";
const star = "/assets/images/card/cardImages/star.svg";

const ProductCard = ({ product }) => {
    const { wishlist, setWishlist, addToWishlist, removeFromWishlist } = useWishlist();
    const { Cart, setCart, addToCart, removeFromCart } = useCart();

    // Check if the current product ID exists within the wishlist array of objects
    const isWishlisted = wishlist.some(item => item.id === product.id);
    const isCarted = Cart.some(item => item.id === product.id);

    return (
        <div className="product-card p-3 cursor-pointer transition-all duration-300 hover:shadow-2xl group">
            <Link to={`/product/${product.id}`}>
                <div className="card relative h-[200px] sm:h-[250px] w-full bg-[var(--color-light-gray)] flex justify-center items-center overflow-hidden rounded-[4px]">
                    <div className="actions">
                        {product.discountedPrice && (
                            <div className="sale-tag absolute top-[12px] left-[12px] bg-[var(--card-color)] h-[26px] w-[55px] text-white rounded-[4px] flex justify-center items-center">
                                <span className="font-[400] text-[12px] font-[Poppins]">-40%</span>
                            </div>
                        )}
                        <div className="action-buttons absolute top-[12px] right-[12px] flex flex-col gap-[8px] ">
                            <button onClick={(e) => { e.preventDefault(); isWishlisted ? removeFromWishlist(product) : addToWishlist(product); }}>
                                <div className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center cursor-pointer">
                                    <img src={isWishlisted ? products.selectedWishlistImage : products.wishlistImage} alt="wishlist" />
                                </div>
                            </button>
                            <button onClick={(e) => e.preventDefault()}>
                                <div className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center cursor-pointer">
                                    <img src={products.viewImage} alt="view" />
                                </div>
                            </button>
                        </div>
                    </div>

                    <div className="card-img flex justify-center items-center w-[140px] sm:w-[190px] h-[140px] sm:h-[180px]">
                        <img src={product.image} alt={product.title} className="max-h-full object-contain" />
                    </div>

                    <div onClick={(e) => { e.preventDefault(); isCarted ? removeFromCart(product) : addToCart(product); }} className="hidden lg:flex absolute bottom-[-100%] left-0 w-full bg-black text-white sm:justify-center py-2 transition-all duration-300 group-hover:bottom-0 ">
                        <p className="font-[Poppins] text-[14px] sm:text-[16px]">
                            {isCarted ? "Remove From Cart" : "Add To Cart"}
                        </p>
                    </div>
                </div>

                <div className="card-details flex flex-col gap-[6px] pt-[12px]">
                    <div className="card-title font-[Poppins] font-[500] text-[17px] sm:text-[16px] text-[#000] truncate">
                        {product.title}
                    </div>
                    <div className="card-price font-[Poppins] font-[600] text-[16px] sm:text-[16px] text-[var(--card-color)]">
                        {product.price}
                        {product.discountedPrice && (
                            <span className="text-[#000] text-[14px] sm:text-[16px] pl-2 sm:pl-3 line-through opacity-50">
                                {product.discountedPrice}
                            </span>
                        )}
                    </div>
                    <div className="card-rate flex items-center gap-[6px]">
                        <div className="stars flex gap-[2px]">
                            {[...Array(5)].map((_, i) => (
                                <img key={i} src={star} alt="star" className="w-[15px] h-[15px]" />
                            ))}
                        </div>
                        <div className="customer-ratio">
                            <p className="font-[Poppins] text-[12px] sm:text-[14px] text-gray-500">
                                ({product.reviews || 0})
                            </p>
                        </div>
                    </div>
                </div>
                <div onClick={(e) => { e.preventDefault(); isCarted ? removeFromCart(product) : addToCart(product); }} className="block sm:hidden font-[Poppins] text-[14px] sm:text-[16px] text-center mt-5 px-5 py-2 rounded-md bg-black hover:bg-gray-800 text-white">{isCarted ? "Remove From Cart" : "Add To Cart"}</div>
            </Link>
        </div>
    );
};

export default ProductCard;
