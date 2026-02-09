import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
const leftArrow = "/assets/images/card/arrows/icons_arrow-left.svg";
const rightArrow = "/assets/images/card/arrows/icons arrow-right.svg";
const wishlist = "/assets/images/card/cardImages/wishlist.svg";
const view = "/assets/images/card/cardImages/view.svg";
const star = "/assets/images/card/cardImages/star.svg";

//sale images
const i1 = "/assets/images/card/cardImages/i1.png";
const i2 = "/assets/images/card/cardImages/i2.png";
const i3 = "/assets/images/card/cardImages/i3.png";
const i4 = "/assets/images/card/cardImages/i4.png";

const flashSalesData = [
    {
        id: 1,
        productId: 'havit-gamepad',
        viewImage: view,
        wishlistImage: wishlist,
        image: i1,
        title: "HAVIT HV-G92 Gamepad",
        price: "$100",
        discountedPrice: "$50",
        rating: "4.5",
        starImage: star,
        reviews: "100",
    },
    {
        id: 2,
        productId: 'ak900-keyboard',
        viewImage: view,
        wishlistImage: wishlist,
        image: i2,
        title: "AK-900 Wired Keyboard",
        price: "$100",
        discountedPrice: "$50",
        rating: "4.5",
        starImage: star,
        reviews: "100",
    },
    {
        id: 3,
        productId: 'ips-monitor',
        viewImage: view,
        wishlistImage: wishlist,
        image: i3,
        title: "IPS LCD Gaming Monitor",
        price: "$100",
        discountedPrice: "$50",
        rating: "4.5",
        starImage: star,
        reviews: "100",
    },
    {
        id: 4,
        productId: 'comfort-chair',
        viewImage: view,
        wishlistImage: wishlist,
        image: i4,
        title: "S-Series Comfort Chair",
        price: "$100",
        discountedPrice: "$50",
        rating: "4.5",
        starImage: star,
        reviews: "100",
    }
]

export const FlashSales = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        // Set countdown date (3 days from now)
        const countDownDate = new Date();
        countDownDate.setDate(countDownDate.getDate() + 30);

        const interval = setInterval(() => {
            const now = Date.now();
            const distance = countDownDate - now;

            if (distance <= 0) {
                clearInterval(interval);
                setTimeLeft({
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0,
                });
                return;
            }

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((distance / (1000 * 60)) % 60),
                seconds: Math.floor((distance / 1000) % 60),
            });
        }, 1000);

        // Cleanup interval on unmount
        return () => clearInterval(interval);
    }, []);

    const formatTime = (time) => String(time).padStart(2, '0');
    return (
        <div>
            <section className="flash-sales-section mt-[20px] flex justify-center items-center">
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
                                <div
                                    className="flash-sales-timer items-end flex gap-3 sm:gap-5 font-[Inter] text-[18px] sm:text-[32px] font-[700] font-bold order-2 sm:order-1">
                                    <div className="days">
                                        <p className="text-[10px] sm:text-[12px]">Days</p>
                                        <span id="days">{formatTime(timeLeft.days)}</span>
                                    </div>
                                    <span className="text-[var(--card-color)]"> : </span>
                                    <div className="hours">
                                        <p className="text-[10px] sm:text-[12px]">Hours</p>
                                        <span id="hours">{formatTime(timeLeft.hours)}</span>
                                    </div>
                                    <span className="text-[var(--card-color)]"> : </span>
                                    <div className="minutes">
                                        <p className="text-[10px] sm:text-[12px]">Minutes</p>
                                        <span id="minutes">{formatTime(timeLeft.minutes)}</span>
                                    </div>
                                    <span className="text-[var(--card-color)]"> : </span>
                                    <div className="seconds">
                                        <p className="text-[10px] sm:text-[12px]">Seconds</p>
                                        <span id="seconds">{formatTime(timeLeft.seconds)}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flash-navigation hidden sm:flex items-center gap-3 order-2">
                                <button className="prev-btn">
                                    <div
                                        className="left-arrow h-[46px] w-[46px] rounded-full flex justify-center items-center bg-[var(--color-light-gray)]">
                                        <img src={leftArrow} alt="" />
                                    </div>
                                </button>
                                <button className="next-btn">
                                    <div
                                        className="right-arrow h-[46px] w-[46px] rounded-full flex justify-center items-center bg-[var(--color-light-gray)]">
                                        <img src={rightArrow} alt="" />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flash-sales-card grid grid-cols-2 lg:grid-cols-4 gap-[20px] sm:gap-[40px]">
                        {flashSalesData.map((flashsale, index) => (
                            <div key={index} className="sale-card p-3 cursor-pointer transition-all duration-300 hover:shadow-2xl group">
                                <Link to={`/product/${flashsale.productId}`}>
                                    <div
                                        className="card relative h-[200px] sm:h-[250px] w-full bg-[var(--color-light-gray)] flex justify-center items-center overflow-hidden">
                                        <div className="actions">
                                            <div
                                                className="sale-tag absolute top-[12px] left-[12px] bg-[var(--card-color)] h-[26px] w-[55px] text-white rounded-[4px] flex justify-center items-center">
                                                <span className="font-[400] text-[12px] font-[Poppins]">-40%</span>
                                            </div>
                                            <div className="action-buttons absolute top-[12px] right-[12px] flex flex-col gap-[8px]">
                                                <button onClick={(e) => e.preventDefault()}>
                                                    <div
                                                        className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                        <img src={flashsale.wishlistImage} alt="" />
                                                    </div>
                                                </button>
                                                <button onClick={(e) => e.preventDefault()}>
                                                    <div
                                                        className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                        <img src={flashsale.viewImage} alt="" />
                                                    </div>
                                                </button>
                                            </div>
                                        </div>

                                        <div className="card-img flex justify-center items-center w-[140px] sm:w-[190px] h-[140px] sm:h-[180px]">
                                            <img src={flashsale.image} alt="" />
                                        </div>

                                        <div
                                            className="hidden lg:flex absolute bottom-[-100%] left-0 w-full bg-black text-white sm:justify-center py-2 transition-all duration-300 group-hover:bottom-0">
                                            <p className="font-[Poppins] text-[14px] sm:text-[16px]">
                                                Add To Cart
                                            </p>
                                        </div>
                                    </div>

                                    <div className="card-details flex flex-col gap-[6px] pt-[12px]">
                                        <div className="card-title font-[Poppins] font-[500]  font-[500]  text-[17px] sm:text-[16px] text-[#000]">
                                            {flashsale.title}
                                        </div>
                                        <div className="card-price font-[Poppins] font-[600] text-[16px] sm:text-[16px] text-[var(--card-color)]">
                                            {flashsale.price}
                                            <span className="text-[#000] text-[14px] sm:text-[16px] pl-2 sm:pl-3 line-through">{flashsale.discountedPrice}</span>
                                        </div>
                                        <div className="card-rate flex items-center gap-[6px]">
                                            <div className="stars flex gap-[2px]">
                                                <img src={flashsale.starImage} alt="" />
                                                <img src={flashsale.starImage} alt="" />
                                                <img src={flashsale.starImage} alt="" />
                                                <img src={flashsale.starImage} alt="" />
                                                <img src={flashsale.starImage} alt="" />
                                            </div>
                                            <div className="customer-ratio">
                                                <p className="font-[Poppins] text-[12px] sm:text-[14px] text-[#000]">
                                                    ({flashsale.reviews})
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card-cart block mt-4 lg:hidden">
                                        <div className="best-button flex justify-center">
                                            <button onClick={(e) => e.preventDefault()}>
                                                <div
                                                    className="button h-[38px] sm:h-[56px] rounded-[4px] w-[120px] sm:w-[159px] bg-black flex justify-center items-center sm:mt-[2rem]">
                                                    <p className="font-[Poppins] text-[14px] sm:text-[16px] text-[#fff]">
                                                        Add To Cart
                                                    </p>
                                                </div>
                                            </button>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                    <div className="flash-button flex justify-center items-center">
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
