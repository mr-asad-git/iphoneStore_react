import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { register } from 'swiper/element/bundle';
const apple = "/assets/images/hero/heroImg/apple.png";
const arrow = "/assets/images/hero/heroImg/arrow-r.png";
const right = "/assets/images/hero/category/right.svg";
const heroImg_endframe = "/assets/images/hero/heroImg/hero_endframe.png";

export const Hero = () => {
    useEffect(() => {
        // Register Swiper custom elements
        register();
    }, []);

    const swiperStyle = {
        '--swiper-pagination-bullet-inactive-color': 'gray',
        '--swiper-pagination-bullet-inactive-opacity': '1',
        '--swiper-pagination-color': 'red',
        '--swiper-pagination-bullet-size': '12px',
    };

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
                        <swiper-container
                            speed="500"
                            pagination="true"
                            autoplay="true"
                            loop="true"
                            className="w-full sm:w-[892px]"
                            style={swiperStyle}>
                            <swiper-slide>
                                <div className="hero-img bg-black w-full h-[53vh] flex justify-between">
                                    <div className="text-data relative top-[15%] left-[10%] flex flex-col gap-6">
                                        <div className="logo&text flex items-center gap-5">
                                            <img src={apple} alt="" />
                                            <p className="font-[Poppins] text-white">iPhone 14 Series</p>
                                        </div>
                                        <div className="desc">
                                            <p className="font-[Poppins] font-bold text-white text-4xl sm:text-5xl flex flex-col gap-4">
                                                <span>Up to 10%</span><span> off Voucher</span>
                                            </p>
                                        </div>
                                        <div className="button-div flex items-center gap-5">
                                            <Link to="/product/havit-gamepad">
                                                <button className="shop-now text-white underline underline-offset-8 decoration-1">
                                                    Shop Now
                                                </button>
                                            </Link>
                                            <img src={arrow} alt="" />
                                        </div>
                                    </div>
                                    <div className="img-data">
                                        <img src={heroImg_endframe} alt="" />
                                    </div>
                                </div>
                            </swiper-slide>

                            <swiper-slide>
                                <div className="hero-img bg-black w-full h-[53vh] flex justify-between">
                                    <div className="text-data relative top-[15%] left-[10%] flex flex-col gap-6">
                                        <div className="logo&text flex items-center gap-5">
                                            <img src={apple} alt="" />
                                            <p className="font-[Poppins] font-[400] text-white">
                                                iPhone 15 Series
                                            </p>
                                        </div>
                                        <div className="desc">
                                            <p className="font-[Poppins] font-[700] font-bold text-white text-5xl flex flex-col gap-4">
                                                <span>Up to 10%</span><span> off Voucher</span>
                                            </p>
                                        </div>
                                        <div className="button-div flex items-center gap-5">
                                            <Link to="/product/ak900-keyboard">
                                                <button className="shop-now text-white underline underline-offset-8 decoration-1">
                                                    Shop Now
                                                </button>
                                            </Link>
                                            <img src={arrow} alt="" />
                                        </div>
                                    </div>
                                    <div className="img-data">
                                        <img src={heroImg_endframe} alt="" />
                                    </div>
                                </div>
                            </swiper-slide>
                            <swiper-slide>
                                <div className="hero-img bg-black w-full h-[53vh] flex justify-between">
                                    <div className="text-data relative top-[15%] left-[10%] flex flex-col gap-6">
                                        <div className="logo&text flex items-center gap-5">
                                            <img src={apple} alt="" />
                                            <p className="font-[Poppins] font-[400] text-white">
                                                iPhone 16 Series
                                            </p>
                                        </div>
                                        <div className="desc">
                                            <p className="font-[Poppins] font-[700] font-bold text-white text-5xl flex flex-col gap-4">
                                                <span>Up to 10%</span><span> off Voucher</span>
                                            </p>
                                        </div>
                                        <div className="button-div flex items-center gap-5">
                                            <Link to="/product/ips-monitor">
                                                <button className="shop-now text-white underline underline-offset-8 decoration-1">
                                                    Shop Now
                                                </button>
                                            </Link>
                                            <img src={arrow} alt="" />
                                        </div>
                                    </div>
                                    <div className="img-data">
                                        <img src={heroImg_endframe} alt="" />
                                    </div>
                                </div>
                            </swiper-slide>
                            <swiper-slide>
                                <div className="hero-img bg-black w-full h-[53vh] flex justify-between">
                                    <div className="text-data relative top-[15%] left-[10%] flex flex-col gap-6">
                                        <div className="logo&text flex items-center gap-5">
                                            <img src={apple} alt="" />
                                            <p className="font-[Poppins] font-[400] text-white">
                                                iPhone 17 Series
                                            </p>
                                        </div>
                                        <div className="desc">
                                            <p className="font-[Poppins] font-[700] font-bold text-white text-5xl flex flex-col gap-4">
                                                <span>Up to 10%</span><span> off Voucher</span>
                                            </p>
                                        </div>
                                        <div className="button-div flex items-center gap-5">
                                            <Link to="/product/comfort-chair">
                                                <button className="shop-now text-white underline underline-offset-8 decoration-1">
                                                    Shop Now
                                                </button>
                                            </Link>
                                            <img src={arrow} alt="" />
                                        </div>
                                    </div>
                                    <div className="img-data">
                                        <img src={heroImg_endframe} alt="" />
                                    </div>
                                </div>
                            </swiper-slide>
                            <swiper-slide>
                                <div className="hero-img bg-black w-full h-[53vh] flex justify-between">
                                    <div className="text-data relative top-[15%] left-[10%] flex flex-col gap-6">
                                        <div className="logo&text flex items-center gap-5">
                                            <img src={apple} alt="" />
                                            <p className="font-[Poppins] font-[400] text-white">
                                                iPhone 18 Series
                                            </p>
                                        </div>
                                        <div className="desc">
                                            <p className="font-[Poppins] font-[700] font-bold text-white text-5xl flex flex-col gap-4">
                                                <span>Up to 10%</span><span> off Voucher</span>
                                            </p>
                                        </div>
                                        <div className="button-div flex items-center gap-5">
                                            <Link to="/product/havit-gamepad">
                                                <button className="shop-now text-white underline underline-offset-8 decoration-1">
                                                    Shop Now
                                                </button>
                                            </Link>
                                            <img src={arrow} alt="" />
                                        </div>
                                    </div>
                                    <div className="img-data">
                                        <img src={heroImg_endframe} alt="" />
                                    </div>
                                </div>
                            </swiper-slide>
                            <swiper-slide>
                                <div className="hero-img bg-black w-full h-[53vh] flex justify-between">
                                    <div className="text-data relative top-[15%] left-[10%] flex flex-col gap-6">
                                        <div className="logo&text flex items-center gap-5">
                                            <img src={apple} alt="" />
                                            <p className="font-[Poppins] font-[400] text-white">
                                                iPhone 19 Series
                                            </p>
                                        </div>
                                        <div className="desc">
                                            <p className="font-[Poppins] font-[700] font-bold text-white text-5xl flex flex-col gap-4">
                                                <span>Up to 10%</span><span> off Voucher</span>
                                            </p>
                                        </div>
                                        <div className="button-div flex items-center gap-5">
                                            <Link to="/product/ak900-keyboard">
                                                <button className="shop-now text-white underline underline-offset-8 decoration-1">
                                                    Shop Now
                                                </button>
                                            </Link>
                                            <img src={arrow} alt="" />
                                        </div>
                                    </div>
                                    <div className="img-data">
                                        <img src={heroImg_endframe} alt="" />
                                    </div>
                                </div>
                            </swiper-slide>
                        </swiper-container>
                    </div>
                </div>
            </section>
        </div>
    );
};
