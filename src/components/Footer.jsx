import React from 'react'

import iconsend from "../assets/images/card/cardImages/icon-send.svg"
import qr from "../assets/images/card/cardImages/QR Code.svg"
import appstore from "../assets/images/card/cardImages/appstore.svg"
import googleplay from "../assets/images/card/cardImages/googleplay.svg"
import facebook from "../assets/images/card/cardImages/facebook.svg"
import twitter from "../assets/images/card/cardImages/twitter.svg"
import instagram from "../assets/images/card/cardImages/instagram.svg"
import linkedin from "../assets/images/card/cardImages/linkedin.svg"

export const Footer = () => {
    return (
        <div>
            <footer className="w-full bg-black flex justify-center items-center py-10 sm:h-[440px]">
                <div
                    className="footer-data flex flex-col sm:flex-row sm:justify-between sm:w-[1170px] sm:h-[236px] text-white gap-10 sm:gap-0 text-center sm:text-left">
                    <div className="f-1 sm:w-[217px] flex flex-col gap-[24px] items-center sm:items-start">
                        <h1 className="f-head font-[Poppins] font-[500] text-[24px] tracking-[3%]">
                            Exclusive
                        </h1>
                        <button className="font-[Poppins] font-[400] text-[16px] leading-[24px] tracking-[3%]">
                            Subscribe
                        </button>
                        <p className="font-[Poppins] font-[400] text-[16px] leading-[24px] tracking-[3%]">
                            Get 10% off your first order
                        </p>
                        <div className="search flex items-center border-[1px] p-2 border-white rounded-[4px] w-full sm:w-auto">
                            <input className="outline-none bg-black placeholder:text-gray-600 indent-2 flex-1" type="text"
                                placeholder="Enter your email" />
                            <img className="w-[24px] h-[24px]" src={iconsend} alt="" />
                        </div>
                    </div>

                    <div className="f-2 sm:w-[175px] flex flex-col gap-[24px] items-center sm:items-start">
                        <h1 className="f-head font-[Poppins] font-[500] text-[24px] tracking-[3%]">
                            Support
                        </h1>
                        <p className="font-[Poppins] font-[400] text-[16px] leading-[24px] tracking-[3%]">
                            111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
                        </p>
                        <p className="font-[Poppins] font-[400] text-[16px] leading-[24px] tracking-[3%]">
                            exclusive@gmail.com
                        </p>
                        <p className="font-[Poppins] font-[400] text-[16px] leading-[24px] tracking-[3%]">
                            +88015-0000-0000
                        </p>
                    </div>

                    <div className="f-3 sm:w-[175px] flex flex-col gap-[24px] items-center sm:items-start">
                        <h1 className="f-head font-[Poppins] font-[500] text-[24px] tracking-[3%]">
                            Account
                        </h1>
                        <button>
                            <p className="font-[Poppins] text-[16px]">My Account</p>
                        </button>
                        <button>
                            <p className="font-[Poppins] text-[16px]">Login / Register</p>
                        </button>
                        <button>
                            <p className="font-[Poppins] text-[16px]">Cart</p>
                        </button>
                        <button>
                            <p className="font-[Poppins] text-[16px]">Wishlist</p>
                        </button>
                        <button>
                            <p className="font-[Poppins] text-[16px]">Shop</p>
                        </button>
                    </div>

                    <div className="f-4 sm:w-[175px] flex flex-col gap-[24px] items-center sm:items-start">
                        <h1 className="f-head font-[Poppins] font-[500] text-[24px] tracking-[3%]">
                            Quick Link
                        </h1>
                        <button>
                            <p className="font-[Poppins] text-[16px]">Privacy Policy</p>
                        </button>
                        <button>
                            <p className="font-[Poppins] text-[16px]">Terms Of Use</p>
                        </button>
                        <button>
                            <p className="font-[Poppins] text-[16px]">FAQ</p>
                        </button>
                        <button>
                            <p className="font-[Poppins] text-[16px]">Contact</p>
                        </button>
                    </div>

                    <div className="f-5 sm:w-[175px] flex flex-col gap-[24px] items-center sm:items-start">
                        <h1 className="f-head font-[Poppins] font-[500] text-[24px] tracking-[3%]">
                            Download App
                        </h1>
                        <p className="font-[Poppins] text-[12px] text-[var(--heading-color)]">
                            Get 10% off your first order
                        </p>
                        <div className="flex gap-[16px] justify-center sm:justify-between">
                            <div className="qr">
                                <img src={qr} alt="" />
                            </div>
                            <div className="store flex flex-col gap-[5px]">
                                <img src={appstore} alt="" />
                                <img src={googleplay} alt="" />
                            </div>
                        </div>
                        <div className="socials flex gap-4 justify-center sm:justify-between w-full">
                            <div className="fb">
                                <img src={facebook} alt="" />
                            </div>
                            <div className="twitter">
                                <img src={twitter} alt="" />
                            </div>
                            <div className="insta">
                                <img src={instagram} alt="" />
                            </div>
                            <div className="linkedin">
                                <img src={linkedin} alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
