import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroCard from '../../../components/HeroCard'
import { register } from 'swiper/element/bundle';
const right = "/assets/images/hero/category/right.svg";

const category = [
    "Woman's Fashion",
    "Men's Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby's & Toys",
    "Groceries & Pets",
    "Health & Beauty",
];
const Hero = () => {


    useEffect(() => {
        register();
    }, []);


    return (
        <div>
            <section className="heroSection w-full hidden lg:block">
                <div
                    className="hero-wrap flex flex-col sm:flex-row justify-center items-start text-xs sm:text-sm tracking-wide leading-7 sm:leading-10 gap-6 px-4 sm:px-0">
                    <div className="cat-div w-full sm:w-[260px]">
                        <div className="hidden sm:flex flex-col font-[Poppins] font-[600] w-full sm:w-[80%] sm:border-r sm:border-gray-200 pt-[30px]">
                            {category.map((item, index) => (
                                <div key={index}
                                    className="cat hover:bg-[var(--color-light-gray)] flex justify-between items-center sm:pl-[18px]"
                                >
                                    <Link to="#" className="font-[Poppins] text-[16px] font-[300]">{item}</Link>

                                    {index < 2 && (
                                        <img className="h-7 w-7 mr-2" src={right} alt="arrow" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="heroImg w-full sm:w-[892px] sm:pt-[30px]">
                        <HeroCard />
                    </div>
                </div>
            </section>
        </div>
    );
}
export default Hero