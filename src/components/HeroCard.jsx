import React from 'react';
import { Link } from 'react-router-dom';

const apple = "/assets/images/hero/heroImg/apple.png";
const arrow = "/assets/images/hero/heroImg/arrow-r.png";
const heroImg_endframe = "/assets/images/hero/heroImg/hero_endframe.png";

export const HeroCard = () => {
    const swiperStyle = {
        '--swiper-pagination-bullet-inactive-color': 'rgba(255,255,255,0.3)',
        '--swiper-pagination-bullet-inactive-opacity': '1',
        '--swiper-pagination-color': '#DB4444',
        '--swiper-pagination-bullet-size': '12px',
    };

    const slides = [
        { id: "1", title: "iPhone 14 Series", desc: "Up to 10% off Voucher" },
        { id: "2", title: "iPhone 15 Series", desc: "Up to 15% off Voucher" },
        { id: "3", title: "iPhone 16 Series", desc: "Up to 20% off Voucher" },
        { id: "4", title: "iPhone 17 Series", desc: "Up to 25% off Voucher" },
        { id: "5", title: "iPhone 18 Series", desc: "Up to 30% off Voucher" },
        { id: "6", title: "iPhone 19 Series", desc: "Up to 35% off Voucher" },
    ];

    return (
        <swiper-container
            speed="500"
            pagination="true"
            autoplay="true"
            loop="true"
            className="w-full sm:w-[892px] rounded-[4px] overflow-hidden"
            style={swiperStyle}>
            {slides.map((slide, index) => (
                <swiper-slide key={index}>
                    <div className="hero-img bg-black w-full h-[350px] sm:h-[450px] lg:h-[53vh] flex justify-between items-center px-8 sm:px-16 overflow-hidden relative">
                        <div className="text-data flex flex-col gap-4 sm:gap-6 z-10 max-w-[50%]">
                            <div className="logo-text flex items-center gap-4">
                                <img src={apple} alt="Apple logo" className="w-8 sm:w-10" />
                                <p className="font-[Poppins] text-white text-sm sm:text-base">{slide.title}</p>
                            </div>
                            <div className="desc">
                                <h2 className="font-[Inter] font-bold text-white text-3xl sm:text-5xl lg:text-6xl leading-tight">
                                    {slide.desc.split(' ')[0]} {slide.desc.split(' ')[1]} <br />
                                    <span className="text-2xl sm:text-4xl lg:text-5xl font-medium">{slide.desc.split(' ').slice(2).join(' ')}</span>
                                </h2>
                            </div>
                            <div className="button-div flex items-center gap-3 group">
                                <Link to={`/product/${slide.id}`} className="flex items-center gap-2">
                                    <span className="shop-now text-white underline underline-offset-8 decoration-2 hover:text-[var(--card-color)] transition-colors font-medium">
                                        Shop Now
                                    </span>
                                    <img src={arrow} alt="arrow" className="group-hover:translate-x-2 transition-transform" />
                                </Link>
                            </div>
                        </div>
                        <div className="img-data absolute right-0 sm:right-10 top-1/2 -translate-y-1/2 h-[70%] sm:h-[80%] flex items-center pointer-events-none">
                            <img src={heroImg_endframe} alt="iPhone Hero" className="h-full object-contain drop-shadow-2xl" />
                        </div>
                    </div>
                </swiper-slide>
            ))}
        </swiper-container>
    );
};

export default HeroCard;
