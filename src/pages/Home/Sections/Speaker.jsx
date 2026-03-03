import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import products from '../../../mui/products';

const speakerImg = "/assets/images/card/cardImages/speaker.svg";

export const Speaker = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 5,
        hours: 23,
        minutes: 59,
        seconds: 35,
    });

    // Extract Speaker product if available
    const speakerProduct = products.Arrival?.find(p => p.title === "Speakers") || { id: "19" };

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(prev => {
                let { days, hours, minutes, seconds } = prev;
                if (seconds > 0) seconds--;
                else {
                    seconds = 59;
                    if (minutes > 0) minutes--;
                    else {
                        minutes = 59;
                        if (hours > 0) hours--;
                        else {
                            hours = 23;
                            if (days > 0) days--;
                        }
                    }
                }
                return { days, hours, minutes, seconds };
            });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (time) => String(time).padStart(2, '0');

    return (
        <section className="enhance-section flex justify-center items-center py-10">
            <div className="enhance-container relative flex flex-col lg:flex-row justify-between items-center w-[90%] sm:w-[75%] bg-black rounded-[4px] p-10 sm:p-20 overflow-hidden">

                {/* Background Glow Effect */}
                <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-[#D9D9D9] opacity-20 blur-[100px] rounded-full"></div>

                <div className="enhance-text flex flex-col gap-8 z-10 w-full lg:w-1/2">
                    <p className="text-[var(--green-color)] font-semibold font-[Poppins] text-base">
                        Categories
                    </p>
                    <h2 className="font-[Inter] font-bold text-4xl sm:text-6xl text-white leading-tight">
                        Enhance Your <br />
                        Music Experience
                    </h2>

                    {/* Countdown Timer */}
                    <div className="timer-circles flex gap-4 sm:gap-6">
                        {[
                            { label: 'Days', value: timeLeft.days },
                            { label: 'Hours', value: timeLeft.hours },
                            { label: 'Minutes', value: timeLeft.minutes },
                            { label: 'Seconds', value: timeLeft.seconds }
                        ].map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center justify-center bg-white w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] rounded-full shadow-lg transition-transform hover:scale-105">
                                <span className="font-bold text-lg sm:text-xl font-[Inter] leading-none">{formatTime(item.value)}</span>
                                <p className="text-[10px] sm:text-[11px] font-[Poppins] font-medium text-black mt-1">{item.label}</p>
                            </div>
                        ))}
                    </div>

                    <Link to={`/product/${speakerProduct.id}`} className="mt-4">
                        <button className="bg-[var(--green-color)] hover:bg-[#00f07c] text-white px-10 py-4 rounded-[4px] font-[Poppins] font-medium transition-all shadow-xl active:scale-95">
                            Buy Now!
                        </button>
                    </Link>
                </div>

                <div className="enhance-img-container lg:w-1/2 flex justify-center items-center mt-12 lg:mt-0 z-10">
                    <div className="relative group">
                        {/* Glow behind image on hover */}
                        <div className="absolute inset-0 bg-[var(--green-color)] opacity-0 group-hover:opacity-10 blur-3xl transition-opacity"></div>
                        <img
                            className="w-[300px] sm:w-[450px] lg:w-[500px] object-contain drop-shadow-[0_20px_50px_rgba(255,255,255,0.2)]"
                            src={speakerImg}
                            alt="Premium Speaker"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
