import React from 'react'
import { Link } from 'react-router-dom'

export const About = () => {
    return (
        <div>

            <div className="bread-hold max-w-[31%] pt-[4rem]">
                <div className="breadcrumb flex justify-center items-center gap-2">
                    <Link to="/">
                        <span className="font-[Poppins] font-[500] text-gray-400">Home /</span>
                    </Link>
                    <span className="font-[Poppins] font-[500] text-black">About</span>
                </div>
            </div>
            <div className="all-data flex flex-col gap-[5rem] pt-[1rem] pb-[6rem] sm:gap-[10rem]">

                <section className="about-us flex justify-center items-center w-full">
                    <div
                        className="about-us-text w-[80%] sm:w-[77%] flex flex-col sm:flex-row items-center gap-[2rem] sm:gap-[5rem]">
                        <div className="about-text flex flex-col gap-[2rem]">
                            <h1
                                className="font-[Inter] text-center sm:text-left text-[32px] sm:text-[54px] font-[600] text-[24px] sm:text-[20px] tracking-[3%]">
                                Our Story
                            </h1>
                            <p
                                className="font-[Poppins] font-[400] text-[20px] sm:text-[16px] sm:w-[525px] sm:leading-[21px] sm:text-[14px] tracking-[3%]">
                                Launced in 2015, Exclusive is South Asia's premier online shopping makterplace with an active
                                presense in Bangladesh. Supported by wide range of tailored marketing, data and service
                                solutions,
                                Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region.
                            </p>
                            <p
                                className="font-[Poppins] font-[400] text-[20px] sm:text-[16px] sm:w-[525px] sm:leading-[21px] sm:text-[14px] tracking-[3%]">
                                Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a
                                diverse assotment in categories ranging from consumer.</p>
                        </div>
                        <div className="about-image">
                            <img src="/assets/images/i1.svg" alt="" />
                        </div>
                    </div>
                </section>


                <section className="actors flex flex-col gap-[2rem]">
                    <div className="act-wrap flex justify-center items-center w-full">
                        <div
                            className="actors-div sm:w-[70%] flex flex-col sm:flex-row sm:justify-center items-center gap-[2rem] sm:gap-[5rem]">
                            <div className="actor">
                                <div className="act-img sm:h-[100%] sm:w-[100%] flex justify-center items-end bg-gray-100 px-6">
                                    <img src="/assets/images/actors/a1.svg" alt="" />
                                </div>
                                <div
                                    className="act-text flex flex-col text-center sm:text-left items-center sm:items-start p-3 gap-5 font-[Poppins]">

                                    <div className="header-text">
                                        <h1
                                            className="font-[600] text-[24px] sm:text-[32px] sm:leading-[48px] sm:text-[20px] tracking-[3%]">
                                            Bill Gates</h1>
                                        <p className="font-[400] text-[16px] sm:leading-[21px] sm:text-[14px] tracking-[3%]">Founder
                                            &
                                            Chairman</p>
                                    </div>
                                    <div className="act-social flex justify-center sm:justify-start w-full gap-[1rem]">
                                        <div className="social">
                                            <img src="/assets/images/social/twitter.svg" alt="" />
                                        </div>
                                        <div className="social">
                                            <img src="/assets/images/social/instagram.svg" alt="" />
                                        </div>
                                        <div className="social">
                                            <img src="/assets/images/social/linkedin.svg" alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="actor">
                                <div className="act-img sm:h-[100%] sm:w-[100%] flex justify-center items-end bg-gray-100 px-6">
                                    <img src="/assets/images/actors/a2.svg" alt="" />
                                </div>
                                <div
                                    className="act-text flex flex-col text-center sm:text-left items-center sm:items-start p-3 gap-5 font-[Poppins]">

                                    <div className="header-text">
                                        <h1
                                            className="font-[600] text-[24px] sm:text-[32px] sm:leading-[48px] sm:text-[20px] tracking-[3%]">
                                            Emma Watson</h1>
                                        <p className="font-[400] text-[16px] sm:leading-[21px] sm:text-[14px] tracking-[3%]">Founder
                                            &
                                            Chairman</p>
                                    </div>
                                    <div className="act-social flex justify-center sm:justify-start w-full gap-[1rem]">
                                        <div className="social">
                                            <img src="/assets/images/social/twitter.svg" alt="" />
                                        </div>
                                        <div className="social">
                                            <img src="/assets/images/social/instagram.svg" alt="" />
                                        </div>
                                        <div className="social">
                                            <img src="/assets/images/social/linkedin.svg" alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="actor">
                                <div className="act-img sm:h-[100%] sm:w-[100%] flex justify-center items-end bg-gray-100 px-6">
                                    <img src="/assets/images/actors/a3.svg" alt="" />
                                </div>
                                <div
                                    className="act-text flex flex-col text-center sm:text-left items-center sm:items-start p-3 gap-5 font-[Poppins]">

                                    <div className="header-text">
                                        <h1
                                            className="font-[600] text-[24px] sm:text-[32px] sm:leading-[48px] sm:text-[20px] tracking-[3%]">
                                            Thomas Sherby</h1>
                                        <p className="font-[400] text-[16px] sm:leading-[21px] sm:text-[14px] tracking-[3%]">Founder
                                            &
                                            Chairman</p>
                                    </div>
                                    <div className="act-social flex justify-center sm:justify-start w-full gap-[1rem]">
                                        <div className="social">
                                            <img src="/assets/images/social/twitter.svg" alt="" />
                                        </div>
                                        <div className="social">
                                            <img src="/assets/images/social/instagram.svg" alt="" />
                                        </div>
                                        <div className="social">
                                            <img src="/assets/images/social/linkedin.svg" alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                    <div className="nav-bars flex justify-center items-center gap-3">
                        <div className="rounded-full w-[12px] h-[12px] bg-gray-300"></div>
                        <div className="rounded-full w-[12px] h-[12px] bg-gray-300"></div>
                        <div className="rounded-full w-[15px] h-[15px] bg-gray-300 relative">
                            <div
                                className="rounded-full w-[10px] h-[10px] bg-red-500 border border-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            </div>
                        </div>
                        <div className="rounded-full w-[12px] h-[12px] bg-gray-300"></div>
                        <div className="rounded-full w-[12px] h-[12px] bg-gray-300"></div>
                    </div>
                </section>
            </div>
        </div>
    )
}
