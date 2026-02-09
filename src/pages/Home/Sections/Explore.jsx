import React from 'react'
import { Link } from 'react-router-dom'
import leftArrow from "../../../assets/images/card/arrows/icons_arrow-left.svg"
import rightArrow from "../../../assets/images/card/arrows/icons arrow-right.svg"
import wishlist from "../../../assets/images/card/cardImages/wishlist.svg"
import view from "../../../assets/images/card/cardImages/view.svg"
import star from "../../../assets/images/card/cardImages/star.svg"


//best sale
import b1 from "../../../assets/images/card/cardImages/b1.png"
import b2 from "../../../assets/images/card/cardImages/b2.png"
import b3 from "../../../assets/images/card/cardImages/b3.png"
import b4 from "../../../assets/images/card/cardImages/b4.png"

const exploreData = [
    {
        id: 1,
        viewImage: view,
        wishlistImage: wishlist,
        image: b1,
        title: "The North Coat",
        price: "$100",
        discountedPrice: "$50",
        rating: "4.5",
        starImage: star,
        reviews: "100",
    },
    {
        id: 2,
        viewImage: view,
        wishlistImage: wishlist,
        image: b2,
        title: "Gucci duffle bag",
        price: "$100",
        discountedPrice: "$50",
        rating: "4.5",
        starImage: star,
        reviews: "100",
    },
    {
        id: 3,
        viewImage: view,
        wishlistImage: wishlist,
        image: b3,
        title: "RGB liquid CPU Cooler",
        price: "$100",
        discountedPrice: "$50",
        rating: "4.5",
        starImage: star,
        reviews: "100",
    },
    {
        id: 4,
        viewImage: view,
        wishlistImage: wishlist,
        image: b4,
        title: "Small BookSelf",
        price: "$100",
        discountedPrice: "$50",
        rating: "4.5",
        starImage: star,
        reviews: "100",
    },
    {
        id: 5,
        viewImage: view,
        wishlistImage: wishlist,
        image: b1,
        title: "The North Coat",
        price: "$100",
        discountedPrice: "$50",
        rating: "4.5",
        starImage: star,
        reviews: "100",
    },
    {
        id: 6,
        viewImage: view,
        wishlistImage: wishlist,
        image: b2,
        title: "Gucci duffle bag",
        price: "$100",
        discountedPrice: "$50",
        rating: "4.5",
        starImage: star,
        reviews: "100",
    },
    {
        id: 7,
        viewImage: view,
        wishlistImage: wishlist,
        image: b3,
        title: "RGB liquid CPU Cooler",
        price: "$100",
        discountedPrice: "$50",
        rating: "4.5",
        starImage: star,
        reviews: "100",
    },
    {
        id: 8,
        viewImage: view,
        wishlistImage: wishlist,
        image: b4,
        title: "Small BookSelf",
        price: "$100",
        discountedPrice: "$50",
        rating: "4.5",
        starImage: star,
        reviews: "100",
    },
]

export const Explore = () => {
    return (
        <div>
            <section className="explore-selling-section flex justify-center items-center">
                <div className="explore-wrap w-[90%] sm:w-[75%] flex flex-col gap-[24px]">
                    <div className="explore-text flex flex-col flex-wrap gap-[20px]">
                        <div className="highlight flex items-center gap-2">
                            <div className="red-box h-[40px] w-[20px] bg-[var(--card-color)] rounded-[3px]"></div>
                            <p className="text-[var(--card-color)] font-[Poppins] font-[600] text-[14px] sm:text-[16px] font-bold">
                                Our Products
                            </p>
                        </div>
                        <div className="text flex justify-between items-center gap-[16px]">
                            <div className="explore-sales-title">
                                <h1 className="font-[Inter] font-[600] text-[24px] sm:text-[36px] tracking-wider">
                                    Explore Our Products
                                </h1>
                            </div>
                            <div className="browse-navigation hidden sm:flex items-center gap-3">
                                <button>
                                    <div
                                        className="left-arrow h-[46px] w-[46px] rounded-full flex justify-center items-center bg-[var(--color-light-gray)]">
                                        <img src={leftArrow} alt="" />
                                    </div>
                                </button>
                                <button>
                                    <div
                                        className="right-arrow h-[46px] w-[46px] rounded-full flex justify-center items-center bg-[var(--color-light-gray)]">
                                        <img src={rightArrow} alt="" />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="explore-sales-card grid grid-cols-2 mt-[2rem] lg:grid-cols-4 gap-[20px] sm:gap-[40px]">
                        {exploreData.map((explore, index) => (
                            <div key={index} className="explore-card p-3 cursor-pointer transition-all duration-300 hover:shadow-2xl group">
                                <div
                                    className="card relative h-[200px] sm:h-[250px] w-full bg-[var(--color-light-gray)] flex justify-center items-center overflow-hidden">
                                    <div className="actions">
                                        <div className="action-buttons absolute top-[12px] right-[12px] flex flex-col gap-[8px]">
                                            <button>
                                                <div
                                                    className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                    <img src={explore.wishlistImage} alt="" />
                                                </div>
                                            </button>
                                            <button>
                                                <div
                                                    className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                    <img src={explore.viewImage} alt="" />
                                                </div>
                                            </button>
                                        </div>
                                    </div>

                                    <div className="card-img flex justify-center items-center w-[140px] sm:w-[190px] h-[140px] sm:h-[180px]">
                                        <img src={explore.image} alt="" />
                                    </div>

                                    <Link to="#"
                                        className="hidden lg:flex absolute bottom-[-100%] left-0 w-full bg-black text-white sm:justify-center py-2 transition-all duration-300 group-hover:bottom-0">
                                        <p className="font-[Poppins] text-[14px] sm:text-[16px]">
                                            Add To Cart
                                        </p>
                                    </Link>
                                </div>

                                <div className="card-details flex flex-col gap-[6px] pt-[12px]">
                                    <div className="card-title font-[Poppins] font-[500]  text-[17px] sm:text-[16px] text-[#000]">
                                        {explore.title}
                                    </div>
                                    <div className="card-price font-[Poppins] font-[600] text-[16px] sm:text-[16px] text-[var(--card-color)]">
                                        {explore.price}
                                        <span className="text-[#000] text-[14px] sm:text-[16px] pl-2 sm:pl-3 line-through">{explore.discountedPrice}</span>
                                    </div>
                                    <div className="card-rate flex items-center gap-[6px]">
                                        <div className="stars flex gap-[2px]">
                                            <img src={explore.starImage} alt="" />
                                            <img src={explore.starImage} alt="" />
                                            <img src={explore.starImage} alt="" />
                                            <img src={explore.starImage} alt="" />
                                            <img src={explore.starImage} alt="" />
                                        </div>
                                        <div className="customer-ratio">
                                            <p className="font-[Poppins] text-[12px] sm:text-[14px] text-[#000]">
                                                ({explore.reviews})
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-cart block mt-4 lg:hidden">
                                    <div className="best-button flex justify-center">
                                        <button>
                                            <div
                                                className="button h-[38px] sm:h-[56px] rounded-[4px] w-[120px] sm:w-[159px] bg-black flex justify-center items-center sm:mt-[2rem]">
                                                <p className="font-[Poppins] text-[14px] sm:text-[16px] text-[#fff]">
                                                    Add To Cart
                                                </p>
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                    <div className="explore-button flex justify-center items-center">
                        <button>
                            <div
                                className="button h-[48px] sm:h-[56px] rounded-[4px] w-[180px] sm:w-[234px] bg-[var(--card-color)] flex justify-center items-center mt-[2rem]">
                                <p className="font-[Poppins] text-[14px] sm:text-[16px] text-[#fff]">
                                    View All Products
                                </p>
                            </div>
                        </button>
                    </div>

                    <div className="end flex justify-center items-center">
                        <hr className="mt-[2rem] text-gray-200 w-[100%]" />
                    </div>
                </div>
            </section>
        </div>
    )
}
