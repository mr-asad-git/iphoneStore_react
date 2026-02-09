import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

// Product data with images
const productsData = {
    'havit-gamepad': {
        id: 'havit-gamepad',
        name: 'HAVIT HV-G92 Gamepad',
        category: 'Gaming',
        price: 120,
        originalPrice: 160,
        discount: 40,
        rating: 5,
        reviews: 88,
        inStock: true,
        description: 'PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.',
        mainImage: '/assets/images/card/cardImages/MainHero.svg',
        thumbnails: [
            '/assets/images/card/cardImages/MainHero(d1).svg',
            '/assets/images/card/cardImages/MainHero(d2).svg',
            '/assets/images/card/cardImages/MainHero(d3).svg',
            '/assets/images/card/cardImages/MainHero(d4).svg'
        ],
        colors: ['green', 'red'],
        sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    'ak900-keyboard': {
        id: 'ak900-keyboard',
        name: 'AK-900 Wired Keyboard',
        category: 'Gaming',
        price: 120,
        originalPrice: 160,
        discount: 40,
        rating: 5,
        reviews: 88,
        inStock: true,
        description: 'Mechanical gaming keyboard with RGB backlight. High quality switches for better gaming experience and durability.',
        mainImage: '/assets/images/card/cardImages/i2.png',
        thumbnails: [
            '/assets/images/card/cardImages/i2.png',
            '/assets/images/card/cardImages/i2.png',
            '/assets/images/card/cardImages/i2.png',
            '/assets/images/card/cardImages/i2.png'
        ],
        colors: ['green', 'red'],
        sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    'ips-monitor': {
        id: 'ips-monitor',
        name: 'IPS LCD Gaming Monitor',
        category: 'Gaming',
        price: 120,
        originalPrice: 160,
        discount: 40,
        rating: 5,
        reviews: 88,
        inStock: true,
        description: '27-inch IPS LCD Gaming Monitor with 144Hz refresh rate. Perfect for gaming and professional work.',
        mainImage: '/assets/images/card/cardImages/i3.png',
        thumbnails: [
            '/assets/images/card/cardImages/i3.png',
            '/assets/images/card/cardImages/i3.png',
            '/assets/images/card/cardImages/i3.png',
            '/assets/images/card/cardImages/i3.png'
        ],
        colors: ['green', 'red'],
        sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    'comfort-chair': {
        id: 'comfort-chair',
        name: 'S-Series Comfort Chair',
        category: 'Gaming',
        price: 120,
        originalPrice: 160,
        discount: 40,
        rating: 5,
        reviews: 88,
        inStock: true,
        description: 'Ergonomic gaming chair with lumbar support. Premium comfort for long gaming sessions.',
        mainImage: '/assets/images/card/cardImages/i4.png',
        thumbnails: [
            '/assets/images/card/cardImages/i4.png',
            '/assets/images/card/cardImages/i4.png',
            '/assets/images/card/cardImages/i4.png',
            '/assets/images/card/cardImages/i4.png'
        ],
        colors: ['green', 'red'],
        sizes: ['XS', 'S', 'M', 'L', 'XL']
    }
};

// Related products for display
const relatedProducts = [
    { id: 'havit-gamepad', image: '/assets/images/card/cardImages/i1.png', name: 'HAVIT HV-G92 Gamepad', price: 120, originalPrice: 160, rating: 5, reviews: 88 },
    { id: 'ak900-keyboard', image: '/assets/images/card/cardImages/i2.png', name: 'AK-900 Wired Keyboard', price: 120, originalPrice: 160, rating: 5, reviews: 88 },
    { id: 'ips-monitor', image: '/assets/images/card/cardImages/i3.png', name: 'IPS LCD Gaming Monitor', price: 120, originalPrice: 160, rating: 5, reviews: 88 },
    { id: 'comfort-chair', image: '/assets/images/card/cardImages/i4.png', name: 'S-Series Comfort Chair', price: 120, originalPrice: 160, rating: 5, reviews: 88 }
];

export const Product = () => {
    const { productId } = useParams();
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState('M');
    const [selectedColor, setSelectedColor] = useState(0);
    const [mainImage, setMainImage] = useState(0);

    // Get product data or default to first product
    const product = productsData[productId] || productsData['havit-gamepad'];

    const increaseQuantity = () => setQuantity(prev => prev + 1);
    const decreaseQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

    return (
        <div>
            {/* Breadcrumb */}
            <div className="bread-hold w-[90%] sm:w-[75%] mx-auto my-4 sm:my-8">
                <div className="breadcrumb flex items-center gap-2">
                    <Link to="/">
                        <span className="font-[Poppins] font-[400] text-[14px] text-gray-400 hover:text-gray-600">Home</span>
                    </Link>
                    <span className="text-gray-400">/</span>
                    <span className="font-[Poppins] font-[400] text-[14px] text-gray-400">{product.category}</span>
                    <span className="text-gray-400">/</span>
                    <span className="font-[Poppins] font-[500] text-[14px] text-black">{product.name}</span>
                </div>
            </div>

            {/* Product Section */}
            <section className="product-selling-section flex justify-center items-center">
                <div className="product-wrap w-[90%] sm:w-[75%] flex flex-col sm:flex-row gap-[3rem]">
                    <div className="reverse-product flex flex-col sm:flex-row flex-col-reverse gap-[24px] w-full">
                        {/* Thumbnail Images */}
                        <div className="product-display grid grid-cols-4 sm:flex sm:flex-col gap-[8px] sm:gap-[16px] w-full sm:w-auto">
                            {product.thumbnails.map((thumb, index) => (
                                <div
                                    key={index}
                                    onClick={() => setMainImage(index)}
                                    className={`display h-[80px] sm:w-[170px] sm:h-[138px] rounded-[4px] flex justify-center items-center bg-gray-100 cursor-pointer hover:border-2 hover:border-red-500 transition-all p-2 ${mainImage === index ? 'border-2 border-red-500' : ''}`}
                                >
                                    <img
                                        src={thumb}
                                        alt={`Thumbnail ${index + 1}`}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Main Product Image */}
                        <div className="product-heroimg">
                            <div className="wrap w-[100%] h-[300px] rounded-[4px] sm:w-[600px] sm:h-[600px] bg-gray-100 flex justify-center items-center p-4">
                                <div className="prod-img w-full h-full flex justify-center items-center">
                                    <img
                                        src={product.thumbnails[mainImage]}
                                        alt={product.name}
                                        className="max-w-full max-h-full object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="product-buy flex flex-col gap-[1rem]">
                        <div className="product-heading">
                            <h1 className="font-[Inter] font-[800] font-bold text-[24px] leading-[24px]">
                                {product.name}
                            </h1>
                        </div>

                        {/* Rating */}
                        <div className="product-rating">
                            <div className="rating flex flex-row gap-[1rem] items-center">
                                <div className="rating-star flex gap-[2px]">
                                    {[...Array(5)].map((_, i) => (
                                        <img key={i} src="/assets/images/card/cardImages/star.svg" alt="star" />
                                    ))}
                                </div>
                                <div className="rating-reviews">
                                    <p className="font-[Poppins] font-[400] text-[14px] sm:text-[16px]">
                                        ({product.reviews} Reviews)
                                    </p>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="w-[2px] h-[20px] bg-gray-300"></span>
                                </div>
                                <div className="product-availability">
                                    <p className="font-[Poppins] font-[400] text-[14px] leading-[21px] text-[var(--green-color)]">
                                        {product.inStock ? 'In-Stock' : 'Out of Stock'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="product-price">
                            <p className="font-[Inter] font-[600] text-[24px] leading-[24px]">${product.price}.00</p>
                        </div>

                        {/* Description */}
                        <div className="product-description">
                            <p className="font-[Poppins] font-[400] text-[14px] sm:text-[14px] leading-[21px]">
                                {product.description}
                            </p>
                        </div>

                        <div className="end flex justify-center items-center">
                            <hr className="w-[100%] border-black" />
                        </div>

                        <div className="wrap flex flex-col gap-[2.4rem]">
                            {/* Color Selection */}
                            <div className="color-selection flex flex-row items-center gap-[10px]">
                                <div className="select-text font-[Inter] font-[400] text-[20px] leading-[20px]">Colours:</div>
                                <div className="color-boxes flex flex-row gap-[10px]">
                                    {product.colors.map((color, index) => (
                                        <button key={index} onClick={() => setSelectedColor(index)}>
                                            <div className={`color-box border-2 ${selectedColor === index ? 'border-black' : 'border-gray-300'} bg-white w-[20px] flex justify-center items-center h-[20px] rounded-full`}>
                                                <div className={`color-box border-2 border-${color}-600 bg-${color}-400 w-[12px] h-[12px] rounded-full`}></div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Size Selection */}
                            <div className="size-boxes flex flex-row items-center gap-[10px]">
                                <div className="size-text flex flex-row items-center">
                                    <p className="font-[Inter] font-[400] text-[20px] leading-[20px]">Size:</p>
                                </div>
                                <div className="size-boxes flex flex-row gap-[10px]">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`font-[Poppins] font-[500] text-[14px] leading-[20px] border ${selectedSize === size ? 'border-red-600 bg-red-600 text-white' : 'border-gray-800'} w-[32px] h-[32px] rounded-[4px] flex justify-center items-center`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Quantity and Buy Button */}
                            <div className="quantity-button flex flex-row items-center gap-[18px]">
                                <div className="quantity flex flex-row items-center">
                                    <button
                                        onClick={decreaseQuantity}
                                        className="w-[44px] h-[40px] border-l border-t border-b border-black flex justify-center items-center rounded-l-[4px]"
                                    >
                                        <p className="font-[Poppins] font-[500] text-[24px]">-</p>
                                    </button>

                                    <input
                                        className="w-[80px] h-[40px] border border-black text-center"
                                        type="text"
                                        value={quantity}
                                        readOnly
                                    />

                                    <button
                                        onClick={increaseQuantity}
                                        className="w-[44px] h-[40px] border border-red-600 bg-red-600 text-white flex justify-center items-center rounded-r-[4px]"
                                    >
                                        <p className="font-[Poppins] font-[500] text-[24px]">+</p>
                                    </button>
                                </div>

                                <div className="button">
                                    <button className="font-[Poppins] font-[500] text-[14px] leading-[20px] bg-[var(--card-color)] text-white w-[165px] h-[44px] rounded-[4px] flex justify-center items-center">
                                        Buy Now
                                    </button>
                                </div>
                                <div className="wishlist w-[40px] h-[40px] border-2 border-gray-400 flex justify-center items-center rounded-[4px]">
                                    <img src="/assets/images/mainNav/favourite.svg" alt="wishlist" />
                                </div>
                            </div>

                            {/* Delivery Details */}
                            <div className="delivery-details w-[100%] flex flex-col items-left">
                                <div className="delivery flex flex-row items-left gap-[10px] w-full items-center border border-gray-300 p-5">
                                    <div className="delivery-image">
                                        <img src="/assets/images/icon-delivery.svg" alt="delivery" />
                                    </div>
                                    <div className="delivery-text w-full">
                                        <h1 className="font-[Poppins] font-[500] text-[16px] leading-[20px]">Free Delivery</h1>
                                        <p className="font-[Poppins] font-[500] text-[12px] leading-[24px] underline">
                                            Enter your postal code for Delivery Availability
                                        </p>
                                    </div>
                                </div>
                                <div className="delivery flex flex-row items-left gap-[10px] w-full items-center border-r border-l border-b border-gray-300 p-5">
                                    <div className="delivery-image">
                                        <img src="/assets/images/Icon-return.svg" alt="return" />
                                    </div>
                                    <div className="delivery-text w-full">
                                        <h1 className="font-[Poppins] font-[500] text-[16px] leading-[20px]">Return Delivery</h1>
                                        <p className="font-[Poppins] font-[500] text-[12px] leading-[24px]">
                                            Free 30 Days Delivery Returns. <span className="underline cursor-pointer">Details</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Items Section */}
            <section className="flash-sales-section mt-[20px] sm:mt-[4rem] flex justify-center items-center">
                <div className="flash-wrap w-[90%] sm:w-[75%] flex flex-col gap-[40px]">
                    <div className="flash-text flex flex-col gap-[24px]">
                        <div className="highlight flex items-center gap-2">
                            <div className="red-box h-[40px] w-[20px] bg-[var(--card-color)] rounded-[3px]"></div>
                            <p className="text-[var(--card-color)] font-[Poppins] font-[600] text-[14px] sm:text-[16px] font-bold">
                                Related Item
                            </p>
                        </div>
                    </div>

                    <div className="flash-sales-card grid grid-cols-2 lg:grid-cols-4 gap-[20px] sm:gap-[40px]">
                        {relatedProducts.map((item) => (
                            <div key={item.id} className="sale-card p-3 cursor-pointer transition-all duration-300 hover:shadow-2xl group">
                                <Link to={`/product/${item.id}`}>
                                    <div className="card relative h-[200px] sm:h-[250px] w-full bg-[var(--color-light-gray)] flex justify-center items-center overflow-hidden">
                                        <div className="actions">
                                            <div className="sale-tag absolute top-[12px] left-[12px] bg-[var(--card-color)] h-[26px] w-[55px] text-white rounded-[4px] flex justify-center items-center">
                                                <span className="font-[400] text-[12px] font-[Poppins]">-40%</span>
                                            </div>
                                            <div className="action-buttons absolute top-[12px] right-[12px] flex flex-col gap-[8px]">
                                                <button onClick={(e) => e.preventDefault()}>
                                                    <div className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                        <img src="/assets/images/card/cardImages/wishlist.svg" alt="wishlist" />
                                                    </div>
                                                </button>
                                                <button onClick={(e) => e.preventDefault()}>
                                                    <div className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                        <img src="/assets/images/card/cardImages/view.svg" alt="view" />
                                                    </div>
                                                </button>
                                            </div>
                                        </div>

                                        <div className="card-img flex justify-center items-center w-[140px] sm:w-[190px] h-[140px] sm:h-[180px]">
                                            <img src={item.image} alt={item.name} />
                                        </div>

                                        <div className="hidden lg:flex absolute bottom-[-100%] left-0 w-full bg-black text-white sm:justify-center py-2 transition-all duration-300 group-hover:bottom-0">
                                            <p className="font-[Poppins] text-[14px] sm:text-[16px]">Add To Cart</p>
                                        </div>
                                    </div>

                                    <div className="card-details flex flex-col gap-[6px] pt-[12px]">
                                        <div className="card-title font-[Poppins] font-[500] text-[17px] sm:text-[16px] text-[#000]">
                                            {item.name}
                                        </div>
                                        <div className="card-price font-[Poppins] font-[600] text-[16px] sm:text-[16px] text-[var(--card-color)]">
                                            ${item.price}
                                            <span className="text-[#000] text-[14px] sm:text-[16px] pl-2 sm:pl-3 line-through">
                                                ${item.originalPrice}
                                            </span>
                                        </div>
                                        <div className="card-rate flex items-center gap-[6px]">
                                            <div className="stars flex gap-[2px]">
                                                {[...Array(item.rating)].map((_, i) => (
                                                    <img key={i} src="/assets/images/card/cardImages/star.svg" alt="star" />
                                                ))}
                                            </div>
                                            <div className="customer-ratio">
                                                <p className="font-[Poppins] text-[12px] sm:text-[14px] text-[#000]">({item.reviews})</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card-cart block mt-4 lg:hidden">
                                        <div className="best-button flex justify-center">
                                            <button onClick={(e) => e.preventDefault()}>
                                                <div className="button h-[38px] sm:h-[56px] rounded-[4px] w-[120px] sm:w-[159px] bg-black flex justify-center items-center sm:mt-[2rem]">
                                                    <p className="font-[Poppins] text-[14px] sm:text-[16px] text-[#fff]">Add To Cart</p>
                                                </div>
                                            </button>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>

                    <div className="flash-button flex justify-center items-center">
                        <Link to="/">
                            <button>
                                <div className="button h-[48px] sm:h-[56px] rounded-[4px] w-[180px] sm:w-[234px] bg-[var(--card-color)] flex justify-center items-center mt-[2rem]">
                                    <p className="font-[Poppins] text-[14px] sm:text-[16px] text-[#fff]">View All Products</p>
                                </div>
                            </button>
                        </Link>
                    </div>

                    <div className="end flex justify-center items-center">
                        <hr className="mt-[2rem] w-[100%]" />
                    </div>
                </div>
            </section>
        </div>
    );
};
