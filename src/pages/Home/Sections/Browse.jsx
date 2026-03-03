import React from 'react'
import { Link } from 'react-router-dom'
import products from '../../../mui/products'

// arrows
const leftArrow = "/assets/images/card/arrows/icons_arrow-left.svg";
const rightArrow = "/assets/images/card/arrows/icons arrow-right.svg";

export const Browse = () => {
    return (
        <div>
            <section className="browse-section flex justify-center items-center">
                <div className="browse-wrap flex flex-col gap-[40px] w-[90%] sm:w-[75%]">
                    <div className="browse-text flex flex-col gap-[24px]">
                        <div className="highlight flex items-center gap-2">
                            <div className="red-box h-[40px] w-[20px] bg-[var(--card-color)] rounded-[3px]"></div>
                            <p className="text-[var(--card-color)] font-[Poppins] font-[600] text-[14px] sm:text-[16px] font-bold">
                                Categories
                            </p>
                        </div>

                        <div className="text flex justify-between items-center">
                            <div className="browse-sales-title">
                                <h1 className="font-[Inter] font-[600] text-[24px] sm:text-[36px] tracking-wider">
                                    Browse By Category
                                </h1>
                            </div>
                            <div className="browse-navigation hidden sm:flex items-center gap-3">
                                <button className="hover:scale-110 transition-transform">
                                    <div className="left-arrow h-[46px] w-[46px] rounded-full flex justify-center items-center bg-[var(--color-light-gray)]">
                                        <img src={leftArrow} alt="prev" />
                                    </div>
                                </button>
                                <button className="hover:scale-110 transition-transform">
                                    <div className="right-arrow h-[46px] w-[46px] rounded-full flex justify-center items-center bg-[var(--color-light-gray)]">
                                        <img src={rightArrow} alt="next" />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="browse-by-category-card grid grid-cols-2 sm:flex sm:gap-[30px] gap-4">
                        {products.Browse.map((browse, index) => (
                            <Link
                                key={index}
                                to={`/AllProducts?category=${browse.title === 'Gaming' ? 'FlashSales' : 'All'}`}
                                className="browse-card p-4 sm:p-5 cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-[var(--card-color)] hover:bg-[var(--card-color)] hover:text-white group w-full sm:w-[170px] h-[120px] sm:h-[145px] outline outline-[1px] outline-gray-300 rounded-[6px] flex justify-center items-center"
                            >
                                <div className="card-data flex flex-col justify-center items-center gap-2 sm:gap-4 transition-all transition-colors duration-300">
                                    <img src={browse.image} alt={browse.title} className="h-[40px] sm:h-[50px] group-hover:invert transition-all" />
                                    <p className="text-center font-[Poppins] font-[500] text-[14px] sm:text-[16px] group-hover:text-white">
                                        {browse.title}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="end flex justify-center items-center">
                        <hr className="mt-[2rem] text-gray-200 w-[100%]" />
                    </div>
                </div>
            </section>
        </div>
    );
};
