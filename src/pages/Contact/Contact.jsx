import React from 'react'
import { Link } from 'react-router-dom'

export const Contact = () => {

    /* ==============================
   TEXTAREA CHARACTER COUNTER
============================== */
    const textarea = document.getElementById("messageBox");
    const counter = document.getElementById("charCount");

    if (textarea && counter) {
        textarea.addEventListener("input", () => {
            counter.textContent = `${textarea.value.length} / 300`;
        });
    }


    return (
        <div className="relative">
            <div className="bread-hold max-w-[31%] pt-[4rem]">
                <div className="breadcrumb flex justify-center items-center gap-2">
                    <Link to="/">
                        <span className="font-[Poppins] font-[500] text-gray-400">Home /</span>
                    </Link>
                    <span className="font-[Poppins] font-[500] text-black">Contact</span>
                </div>
            </div>

            <div className="all-data flex justify-center py-[4rem] min-h-screen w-full px-4">
                <div className="wrap flex flex-col sm:flex-row gap-10 w-full sm:w-auto">

                    {/* Contact Info */}
                    <div
                        className="contact-div w-full sm:w-[340px] sm:h-[457px] flex flex-col sm:justify-center sm:items-center border border-gray-100 shadow-lg rounded-[4px] p-6">
                        <div className="wrap flex flex-col gap-10 w-full">
                            <div className="call-to-us flex flex-col gap-5 w-full font-[Poppins]">
                                <div className="call-head flex items-center gap-3">
                                    <img className="w-[40px] h-[40px]" src="/assets/images/contact/icons-phone.svg" alt="Phone" />
                                    <h1 className="font-[500] text-[14px]">Call To Us</h1>
                                </div>
                                <p className="font-[500] text-[14px]">We are available 24/7, 7 days a week.</p>
                                <p className="font-[500] text-[14px]">Phone: +8801611112222</p>
                            </div>

                            <hr className="w-full text-gray-200" />

                            <div className="write-to-us flex flex-col gap-5 w-full font-[Poppins]">
                                <div className="call-head flex items-center gap-3">
                                    <img className="w-[40px] h-[40px]" src="/assets/images/contact/icons-mail.svg" alt="Email" />
                                    <h1 className="font-[500] text-[14px]">Write To Us</h1>
                                </div>
                                <p className="font-[500] text-[14px]">Fill out our form and we will contact you within 24 hours.</p>
                                <p className="font-[500] text-[14px]">Emails: customer@exclusive.com</p>
                                <p className="font-[500] text-[14px]">Emails: support@exclusive.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Message Form */}
                    <div className="enter-message w-full sm:w-[800px] sm:h-[457px] border border-gray-100 shadow-lg rounded-[4px]">
                        <div className="wrap flex flex-col gap-10 w-full px-6 py-6 sm:px-10 sm:py-10">

                            {/* Inputs */}
                            <div className="input flex flex-col sm:flex-row justify-center items-center gap-5 font-[Poppins] w-full">
                                <div className="relative w-full sm:w-auto">
                                    <label className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 pointer-events-none font-[500]">
                                        Your Name <span className="text-red-500">*</span>
                                    </label>
                                    <input type="text"
                                        className="font-[500] w-full sm:w-[225px] h-[50px] bg-gray-100 rounded-[4px] outline-none indent-3" />
                                </div>

                                <div className="relative w-full sm:w-auto">
                                    <label className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 pointer-events-none font-[500]">
                                        Your Email <span className="text-red-500">*</span>
                                    </label>
                                    <input type="text"
                                        className="font-[500] w-full sm:w-[225px] h-[50px] bg-gray-100 rounded-[4px] outline-none indent-3" />
                                </div>

                                <div className="relative w-full sm:w-auto">
                                    <label className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 pointer-events-none font-[500]">
                                        Your Phone <span className="text-red-500">*</span>
                                    </label>
                                    <input type="text"
                                        className="font-[500] w-full sm:w-[225px] h-[50px] bg-gray-100 rounded-[4px] outline-none indent-3" />
                                </div>
                            </div>

                            {/* Message Box */}
                            <div className="relative w-full">
                                <textarea id="messageBox" maxLength="300"
                                    className="font-[Poppins] text-[16px] w-full h-[200px] bg-gray-100 font-medium rounded-[4px] outline-none resize-none py-5 px-5"
                                    placeholder="Your Message"></textarea>
                                <span id="charCount" className="absolute bottom-2 right-3 text-xs text-gray-500">0 / 300</span>
                            </div>

                            {/* Button */}
                            <div className="input-button flex justify-end items-center">
                                <button
                                    className="bg-red-500 rounded-[4px] font-[Poppins] font-[400] text-white text-[14px] w-full sm:w-[215px] h-[50px] sm:h-[56px]">
                                    Send Message
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
