import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import products from "../../../mui/products";
import ProductCard from "../../../components/ProductCard";

const leftArrow = "/assets/images/card/arrows/icons_arrow-left.svg";
const rightArrow = "/assets/images/card/arrows/icons arrow-right.svg";

export const FlashSales = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        const countDownDate = new Date();
        countDownDate.setDate(countDownDate.getDate() + 30);

        const interval = setInterval(() => {
            const now = Date.now();
            const distance = countDownDate - now;

            if (distance <= 0) {
                clearInterval(interval);
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return;
            }

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((distance / (1000 * 60)) % 60),
                seconds: Math.floor((distance / 1000) % 60),
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const formatTime = (time) => String(time).padStart(2, '0');

    return (
        <div>
            <section className="flash-sales-section mt-[20px] flex justify-center items-center py-10">
                <div className="flash-wrap w-[90%] sm:w-[75%] flex flex-col gap-[40px]">
                    <div className="flash-text flex flex-col gap-[24px]">
                        <div className="highlight flex items-center gap-2">
                            <div className="red-box h-[40px] w-[20px] bg-[var(--card-color)] rounded-[3px]"></div>
                            <p className="text-[var(--card-color)] font-[Poppins] font-[600] text-[14px] sm:text-[16px] font-bold">
                                Today's
                            </p>
                        </div>

                        <div className="text flex justify-between items-center flex-wrap gap-[16px]">
                            <div className="flash-sales-title flex items-center gap-[24px] sm:gap-[87px]">
                                <h1 className="font-[Inter] font-[600] text-[24px] sm:text-[36px] tracking-wider">
                                    Flash Sales
                                </h1>
                                <div className="flash-sales-timer items-end flex gap-3 sm:gap-5 font-[Inter] text-[18px] sm:text-[32px] font-[700] font-bold order-2 sm:order-1">
                                    <div className="timer-unit">
                                        <p className="text-[10px] sm:text-[12px]">Days</p>
                                        <span>{formatTime(timeLeft.days)}</span>
                                    </div>
                                    <span className="text-[var(--card-color)] pb-1"> : </span>
                                    <div className="timer-unit">
                                        <p className="text-[10px] sm:text-[12px]">Hours</p>
                                        <span>{formatTime(timeLeft.hours)}</span>
                                    </div>
                                    <span className="text-[var(--card-color)] pb-1"> : </span>
                                    <div className="timer-unit">
                                        <p className="text-[10px] sm:text-[12px]">Minutes</p>
                                        <span>{formatTime(timeLeft.minutes)}</span>
                                    </div>
                                    <span className="text-[var(--card-color)] pb-1"> : </span>
                                    <div className="timer-unit">
                                        <p className="text-[10px] sm:text-[12px]">Seconds</p>
                                        <span>{formatTime(timeLeft.seconds)}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flash-navigation hidden sm:flex items-center gap-3 order-2">
                                <button className="prev-btn">
                                    <div className="h-[46px] w-[46px] rounded-full flex justify-center items-center bg-[var(--color-light-gray)] hover:bg-gray-200 transition-colors">
                                        <img src={leftArrow} alt="prev" />
                                    </div>
                                </button>
                                <button className="next-btn">
                                    <div className="h-[46px] w-[46px] rounded-full flex justify-center items-center bg-[var(--color-light-gray)] hover:bg-gray-200 transition-colors">
                                        <img src={rightArrow} alt="next" />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flash-sales-card grid grid-cols-2 lg:grid-cols-4 gap-[20px] sm:gap-[40px]">
                        {products.FlashSales.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <div className="flash-button flex justify-center items-center">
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
    );
};
