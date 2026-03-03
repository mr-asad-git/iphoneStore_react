import React, { useEffect } from 'react';
import { register } from 'swiper/element/bundle';
const apple = "/assets/images/hero/heroImg/apple.png";
const arrow = "/assets/images/hero/heroImg/arrow-r.png";
const heroImg_endframe = "/assets/images/hero/heroImg/hero_endframe.png";



export const HeroCard = () => {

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
    return (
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
    )
};

export default HeroCard;
