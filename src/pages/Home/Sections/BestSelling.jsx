import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import products from '../../../mui/products';
import ProductCard from '../../../components/ProductCard';

export const BestSelling = () => {

    return (
        <div>
            <section className="best-selling-section flex justify-center items-center py-10">
                <div className="best-wrap w-[90%] sm:w-[75%] flex flex-col gap-[24px]">
                    <div className="best-text flex flex-col flex-wrap gap-[20px]">
                        <div className="highlight flex items-center gap-2">
                            <div className="red-box h-[40px] w-[20px] bg-[var(--card-color)] rounded-[3px]"></div>
                            <p className="text-[var(--card-color)] font-[Poppins] font-[600] text-[14px] sm:text-[16px] font-bold">
                                This Month
                            </p>
                        </div>
                        <div className="text flex justify-between items-center gap-[16px]">
                            <div className="best-sales-title">
                                <h1 className="font-[Inter] font-[600] text-[24px] sm:text-[36px] tracking-wider">
                                    Best Selling Products
                                </h1>
                            </div>
                            <Link to="/AllProducts" className="best-button flex justify-center sm:justify-end lg:justify-center">
                                <div className="button px-6 py-2 rounded-[4px] bg-[var(--card-color)] text-white hover:bg-opacity-90 transition-all font-[Poppins] text-sm sm:text-base cursor-pointer">
                                    View All
                                </div>
                            </Link>
                        </div>
                    </div>

                    <div className="best-sales-card grid grid-cols-2 mt-[2rem] lg:grid-cols-4 gap-[20px] sm:gap-[40px]">
                        {products.BestSelling.map((product) => (
                            <ProductCard key={product.id} product={product} />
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
