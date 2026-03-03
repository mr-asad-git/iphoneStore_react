import React from 'react'
import { Link } from 'react-router-dom'
import products from '../../../mui/products';
import ProductCard from '../../../components/ProductCard';

const leftArrow = "/assets/images/card/arrows/icons_arrow-left.svg";
const rightArrow = "/assets/images/card/arrows/icons arrow-right.svg";

export const Explore = () => {
    return (
        <div>
            <section className="explore-selling-section flex justify-center items-center py-10">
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
                                <button className="hover:scale-110 transition-transform">
                                    <div className="h-[46px] w-[46px] rounded-full flex justify-center items-center bg-[var(--color-light-gray)]">
                                        <img src={leftArrow} alt="prev" />
                                    </div>
                                </button>
                                <button className="hover:scale-110 transition-transform">
                                    <div className="h-[46px] w-[46px] rounded-full flex justify-center items-center bg-[var(--color-light-gray)]">
                                        <img src={rightArrow} alt="next" />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="explore-sales-card grid grid-cols-2 mt-[2rem] lg:grid-cols-4 gap-[20px] sm:gap-[40px]">
                        {products.ExploreData.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <div className="explore-button flex justify-center items-center">
                        <Link to="/AllProducts">
                            <button className='cursor-pointer bg-[var(--card-color)] text-white px-12 py-4 rounded-[4px] font-[Poppins] font-medium hover:bg-opacity-90 transition-all'>
                                View All Products
                            </button>
                        </Link>
                    </div>

                    <div className="end flex justify-center items-center">
                        <hr className="mt-[2rem] text-gray-200 w-[100%]" />
                    </div>
                </div>
            </section>
        </div>
    )
}
