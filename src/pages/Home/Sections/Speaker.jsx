import React from 'react'

import speaker from "../../../assets/images/card/cardImages/speaker.svg"

export const Speaker = () => {
    return (
        <div><section className="enhance flex justify-center items-center">
            <div
                className="enhance-div flex flex-col-reverse lg:flex-row lg:justify-around items-center w-[1170px] h-[650px] py-10 lg:w-[1170px] lg:h-[500px] bg-black">
                <div className="enhance-text flex flex-col gap-[2rem]">
                    <p className="text-[var(--green-color)] font-[Poppins] font-[600] text-[16px] sm:text-[16px] leading-[20px]">
                        Categories
                    </p>
                    <h1
                        className="font-[Inter] font-[600] text-[26px] sm:text-[48px] leading-[20px] text-[var(--heading-color)] leading-[40px] sm:leading-[60px]">
                        Enhance Your <br />
                        Music Experience
                    </h1>
                    <div className="timer">
                        <div className="flash-sales-timer flex gap-3 sm:gap-5 font-[Inter] font-bold order-2 sm:order-1">
                            <div className="flex flex-col items-center bg-white sm:w-[62px] sm:h-[62px] rounded-[100%] px-3 py-2 shadow">
                                <span id="days" className="text-[18px] sm:text-[16px]">00</span>
                                <p className="text-[10px] sm:text-[12px] sm:text-black">Days</p>
                            </div>

                            <div className="flex flex-col items-center bg-white sm:w-[62px] sm:h-[62px] rounded-[100%] px-3 py-2 shadow">
                                <span id="hours" className="text-[18px] sm:text-[16px]">00</span>
                                <p className="text-[10px] sm:text-[12px] sm:text-black">Hours</p>
                            </div>

                            <div className="flex flex-col items-center bg-white sm:w-[62px] sm:h-[62px] rounded-[100%] px-3 py-2 shadow">
                                <span id="minutes" className="text-[18px] sm:text-[16px]">00</span>
                                <p className="text-[10px] sm:text-[12px] sm:text-black">
                                    Minutes
                                </p>
                            </div>

                            <div className="flex flex-col items-center bg-white sm:w-[62px] sm:h-[62px] rounded-[100%] px-3 py-2 shadow">
                                <span id="seconds" className="text-[18px] sm:text-[16px]">00</span>
                                <p className="text-[10px] sm:text-[12px] sm:text-black">
                                    Seconds
                                </p>
                            </div>
                        </div>
                    </div>
                    <button>
                        <div
                            className="button w-[171px] h-[56px] bg-[var(--green-color)] text-center flex justify-center items-center text-[#fff] rounded-[4px]">
                            Buy Now!
                        </div>
                    </button>
                </div>
                <div className="enhance-img">
                    <img className="w-[450px] h-[300px] lg:w-full lg:h-full" src={speaker} alt="" />
                </div>
            </div>
        </section></div>
    )
}
