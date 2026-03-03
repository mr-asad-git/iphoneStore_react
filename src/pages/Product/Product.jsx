import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import products from '../../mui/products';
import deliveryIcon from "/assets/images/icon-delivery.svg"
import returnIcon from "/assets/images/Icon-return.svg"

export const Product = () => {
    const { productId } = useParams();
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState('M');
    const [selectedColor, setSelectedColor] = useState(0);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    // Flatten all products into one searchable list with explicit categories
    const allProducts = [
        ...(products.FlashSales?.map(p => ({ ...p, category: 'FlashSales' })) || []),
        ...(products.BestSelling?.map(p => ({ ...p, category: 'BestSelling' })) || []),
        ...(products.ExploreData?.map(p => ({ ...p, category: 'Explore' })) || []),
        ...(products.Arrival?.map(p => ({ ...p, category: 'Arrival' })) || [])
    ];

    // Find the product based on ID from URL
    const product = allProducts.find(p => String(p.id) === productId) || allProducts[0];

    // Reset certain states when product changes
    useEffect(() => {
        setActiveImageIndex(0);
        setQuantity(1);
    }, [productId]);

    if (!product) {
        return <div className="text-center py-20 font-[Poppins]">Product not found</div>;
    }

    const increaseQuantity = () => setQuantity(prev => prev + 1);
    const decreaseQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

    // Helper for star rendering
    const ratingValue = parseFloat(product.rating) || 5;

    return (
        <div className="product-page-wrapper">
            {/* Breadcrumb */}
            <div className="bread-hold w-[90%] sm:w-[75%] mx-auto my-4 sm:my-8">
                <div className="breadcrumb flex items-center gap-2">
                    <Link to="/">
                        <span className="font-[Poppins] font-[400] text-[14px] text-gray-400 hover:text-black transition-colors">Home</span>
                    </Link>
                    <span className="text-gray-400">/</span>
                    <span className="font-[Poppins] font-[400] text-[14px] text-gray-400">{product.category || 'Product'}</span>
                    <span className="text-gray-400">/</span>
                    <span className="font-[Poppins] font-[500] text-[14px] text-black">{product.title || product.name}</span>
                </div>
            </div>

            {/* Product Section */}
            <section className="product-display-section flex justify-center items-center pb-20">
                <div className="product-wrap w-[90%] sm:w-[75%] flex flex-col lg:flex-row gap-[3rem]">

                    {/* Image Gallery */}
                    <div className="gallery-container flex flex-col-reverse md:flex-row gap-[24px] lg:w-[65%]">
                        {/* Thumbnails */}
                        <div className="thumbnails-list flex md:flex-col gap-[16px] overflow-x-auto md:overflow-y-auto scrollbar-hide">
                            {(product.thumbnails || [product.image]).map((thumb, index) => (
                                <div
                                    key={index}
                                    onClick={() => setActiveImageIndex(index)}
                                    className={`thumb-box min-w-[80px] h-[80px] md:w-[170px] md:h-[138px] rounded-[4px] flex justify-center items-center bg-[#F5F5F5] cursor-pointer transition-all p-3 border-2 ${activeImageIndex === index ? 'border-[var(--card-color)]' : 'border-transparent hover:border-gray-300'}`}
                                >
                                    <img
                                        src={thumb}
                                        alt={`View ${index + 1}`}
                                        className="max-h-full max-w-full object-contain"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Main Hero Image */}
                        <div className="main-hero-box flex-grow bg-[#F5F5F5] rounded-[4px] flex justify-center items-center min-h-[350px] md:min-h-[500px] lg:h-[600px] p-10">
                            <img
                                src={(product.thumbnails || [product.image])[activeImageIndex]}
                                alt={product.title}
                                className="max-h-full max-w-full object-contain drop-shadow-xl"
                            />
                        </div>
                    </div>

                    {/* Product Order Form */}
                    <div className="product-details lg:w-[35%] flex flex-col gap-6">
                        <div className="flex flex-col gap-3">
                            <h1 className="text-2xl sm:text-3xl font-bold font-[Inter] tracking-tight">{product.title || product.name}</h1>

                            {/* Rating & Stock */}
                            <div className="flex items-center gap-4">
                                <div className="stars flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <img
                                            key={i}
                                            src="/assets/images/card/cardImages/star.svg"
                                            alt="star"
                                            className={`w-4 h-4 ${i >= Math.floor(ratingValue) ? 'opacity-30' : ''}`}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-500 font-[Poppins]">({product.reviews} Reviews)</span>
                                <span className="text-gray-300">|</span>
                                <span className="text-sm text-[var(--green-color)] font-medium font-[Poppins]">
                                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                                </span>
                            </div>

                            {/* Price */}
                            <div className="text-2xl font-semibold font-[Inter] tracking-tight mt-1">
                                {product.price}
                                {product.discountedPrice && (
                                    <span className="text-lg text-gray-400 line-through ml-3 font-normal">{product.discountedPrice}</span>
                                )}
                            </div>
                        </div>

                        <p className="text-[14px] leading-relaxed text-gray-700 font-[Poppins] border-b border-gray-200 pb-6">
                            {product.description || "No description available for this premium item."}
                        </p>

                        <div className="flex flex-col gap-8">
                            {/* Colors */}
                            <div className="flex items-center gap-4">
                                <span className="text-xl font-[Inter]">Colours:</span>
                                <div className="flex gap-2">
                                    {['#A0BCE0', '#E07575'].map((color, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedColor(idx)}
                                            className={`w-5 h-5 rounded-full border-2 transition-all ${selectedColor === idx ? 'border-black scale-125' : 'border-transparent'}`}
                                            style={{ backgroundColor: color }}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Sizes */}
                            <div className="flex items-center gap-4">
                                <span className="text-xl font-[Inter]">Size:</span>
                                <div className="flex gap-3">
                                    {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`w-8 h-8 flex items-center justify-center rounded border transition-all text-xs font-bold ${selectedSize === size ? 'bg-[var(--card-color)] border-[var(--card-color)] text-white' : 'border-gray-300 hover:border-black'}`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Add to Cart Area */}
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex border border-gray-400 rounded overflow-hidden">
                                    <button
                                        onClick={decreaseQuantity}
                                        className="px-4 py-2 hover:bg-[var(--card-color)] hover:text-white transition-colors text-xl"
                                    > - </button>
                                    <div className="px-6 py-2 border-x border-gray-400 font-bold min-w-[60px] text-center">{quantity}</div>
                                    <button
                                        onClick={increaseQuantity}
                                        className="px-4 py-2 bg-[var(--card-color)] text-white hover:bg-opacity-90 transition-colors text-xl"
                                    > + </button>
                                </div>
                                <button className="flex-grow bg-[var(--card-color)] text-white font-bold py-3 rounded hover:bg-opacity-90 transition-all shadow-lg active:scale-95">
                                    Buy Now
                                </button>
                                <button className="p-2 border border-gray-300 rounded hover:border-black transition-all">
                                    <img src="/assets/images/mainNav/favourite.svg" alt="favourite" className="w-6 h-6" />
                                </button>
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <div className="border border-gray-300 rounded overflow-hidden mt-4">
                            <div className="flex items-center gap-4 p-4 border-b border-gray-300">
                                <img src={deliveryIcon} alt="delivery" className="w-10 h-10" />
                                <div>
                                    <p className="font-bold text-sm">Free Delivery</p>
                                    <p className="text-xs underline cursor-pointer">Enter your postal code for Availability</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4">
                                <img src={returnIcon} alt="return" className="w-10 h-10" />
                                <div>
                                    <p className="font-bold text-sm">Return Delivery</p>
                                    <p className="text-xs">Free 30 Days Delivery Returns. <span className="underline cursor-pointer">Details</span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Items */}
            <section className="related-items-section py-20 bg-white">
                <div className="container w-[90%] sm:w-[75%] mx-auto flex flex-col gap-10">
                    <div className="flex items-center gap-4">
                        <div className="w-5 h-10 bg-[var(--card-color)] rounded-[4px]"></div>
                        <h2 className="text-[var(--card-color)] font-bold font-[Poppins]">Related Items</h2>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
                        {allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4).map((item, idx) => (
                            <div key={item.id} className="opacity-0 translate-y-4 animate-fade-in" style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'forwards' }}>
                                <Link to={`/product/${item.id}`} className="group block">
                                    <div className="relative bg-[#F5F5F5] rounded-[4px] aspect-square flex items-center justify-center p-8 overflow-hidden">
                                        <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500" />
                                        <div className="absolute bottom-[-100%] left-0 w-full bg-black text-white text-center py-2 group-hover:bottom-0 transition-all duration-300 font-[Poppins] text-sm">
                                            Add To Cart
                                        </div>
                                    </div>
                                    <div className="mt-4 flex flex-col gap-2">
                                        <h3 className="font-bold truncate font-[Inter]">{item.title}</h3>
                                        <div className="flex gap-3 items-center">
                                            <span className="text-[var(--card-color)] font-bold">{item.price}</span>
                                            {item.discountedPrice && <span className="text-gray-400 line-through text-sm">{item.discountedPrice}</span>}
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fadeIn 0.8s ease-out forwards;
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
};
