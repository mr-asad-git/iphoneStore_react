import React from 'react'
import products from '../../../mui/products'
import { Link } from 'react-router-dom'
// arrows
const leftArrow = "/assets/images/card/arrows/icons_arrow-left.svg";
const rightArrow = "/assets/images/card/arrows/icons arrow-right.svg";

export const Arrival = () => {
    return (
        <div>
            <section className="new-section w-[100%] sm:w-full flex justify-center items-center">
                <div className="new-section flex flex-col gap-[40px] w-[90%] sm:w-[75%] sm:h-[768px]">
                    <div className="new-text flex flex-col gap-[24px] block">
                        <div className="highlight flex items-center gap-2">
                            <div className="red-box h-[40px] w-[20px] bg-[var(--card-color)] rounded-[3px]"></div>
                            <p className="text-[var(--card-color)] font-[Poppins] font-[600] text-[14px] sm:text-[16px] font-bold">
                                Featured
                            </p>
                        </div>

                        <div className="text flex justify-between items-center">
                            <div className="new-title">
                                <h1 className="font-[Inter] font-[600] text-[24px] sm:text-[36px] tracking-wider">
                                    New Arrival
                                </h1>
                            </div>
                            <div className="new-navigation hidden sm:flex items-center gap-3">
                                <button>
                                    <div
                                        className="left-arrow h-[46px] w-[46px] rounded-full flex justify-center items-center bg-[var(--color-light-gray)]">
                                        <img src={leftArrow} alt="" />
                                    </div>
                                </button>
                                <button>
                                    <div
                                        className="right-arrow h-[46px] w-[46px] rounded-full flex justify-center items-center bg-[var(--color-light-gray)]">
                                        <img src={rightArrow} alt="" />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div
                        className="new-card flex flex-col sm:flex-row justify-between items-center sm:w-[1170px] sm:h-[600px] gap-[20px]">
                        <div className="new-c1 h-[300px] w-full sm:w-[570px] sm:h-[600px] bg-black relative flex justify-end items-end">
                            <img className="h-[280px] w-[280px] sm:h-[511px] sm:w-[511px]" src={products.Arrival[0].image}
                                alt="" />
                            <div className="card-text absolute bottom-[40px] sm:leading-[4rem] text-white left-[20px]">
                                <h1 className="font-[Inter] font-[600] text-[40px] sm:text-[36px] tracking-[3%]">
                                    {products.Arrival[0].title}
                                </h1>
                                <p className="font-[Poppins] font-[400] text-[20px] sm:text-[16px] sm:leading-[21px] tracking-[3%]">
                                    {products.Arrival[0].description}
                                </p>
                                <Link
                                    to={`/product/${products.Arrival[0].id}`}
                                    className="sm:h-[24px] sm:w-[81px] font-[Poppins] font-[400] text-[16px] sm:text-[16px] underline underline-offset-[4px] decoration-[gray] hover:text-[var(--card-color)] transition-colors">
                                    Shop Now
                                </Link>
                            </div>
                        </div>

                        <div className="new-c2 h-auto w-full sm:h-full sm:w-[570px] flex flex-col gap-[20px]">
                            <div className="new-top relative h-[300px] sm:h-full bg-black sm:bg-black">
                                <img className="absolute right-0 bottom-0 w-[380px] sm:h-full sm:w-full"
                                    src={products.Arrival[1].image} alt="" />
                                <div
                                    className="card-text absolute bottom-[40px] sm:bottom-[20px] leading-[4rem] sm:leading-[4rem] text-white left-[20px]">
                                    <h1 className="font-[Inter] font-[600] text-[40px] sm:text-[36px] tracking-[3%]">
                                        {products.Arrival[1].title}
                                    </h1>
                                    <p
                                        className="font-[Poppins] font-[400] text-[20px] w-[70%] leading-[29px] sm:text-[16px] sm:leading-[21px] tracking-[3%]">
                                        {products.Arrival[1].description}
                                    </p>
                                    <Link
                                        to={`/product/${products.Arrival[1].id}`}
                                        className="sm:h-[24px] sm:w-[81px] font-[Poppins] font-[400] text-[16px] sm:text-[16px] underline underline-offset-[4px] decoration-[gray] hover:text-[var(--card-color)] transition-colors">
                                        Shop Now
                                    </Link>
                                </div>
                            </div>

                            <div className="new-bottom flex flex-col sm:flex-row gap-[20px]">
                                <div className="new-b-l h-[300px] w-full bg-black sm:h-full sm:w-full">
                                    <div className="new-top relative flex justify-center h-full sm:bg-black">
                                        <img className="absolute right-0 bottom-0 w-[250px] h-[250px] sm:h-[175px] sm:w-[175px]"
                                            src={products.Arrival[2].image} alt="" />
                                        <div
                                            className="card-text absolute bottom-[40px] sm:bottom-[20px] leading-[4rem] sm:leading-[4rem] text-white left-[20px]">
                                            <h1 className="font-[Inter] text-[40px] font-[600] sm:text-[24px]">
                                                {products.Arrival[2].title}
                                            </h1>
                                            <p className="font-[Poppins] font-[400] text-[20px] sm:text-[16px] sm:leading-[21px] tracking-[3%]">
                                                {products.Arrival[2].description}
                                            </p>
                                            <Link
                                                to={`/product/${products.Arrival[2].id}`}
                                                className="sm:h-[24px] sm:w-[81px] font-[Poppins] sfont-[400] text-[16px] sm:text-[16px] underline underline-offset-[4px] decoration-[gray] hover:text-[var(--card-color)] transition-colors">
                                                Shop Now
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div className="new-b-r h-[300px] w-full sm:h-full sm:w-full sm:bg-gray-300">
                                    <div className="new-top relative flex justify-center items-center h-full bg-black sm:bg-black">
                                        <img className="sm:h-[203px] sm:w-[150px]" src={products.Arrival[3].image} alt="" />
                                        <div
                                            className="card-text absolute bottom-[40px] sm:bottom-[20px] sm:leading-[4rem] text-white left-[20px]">
                                            <h1 className="font-[Inter] font-[600] text-[40px] sm:text-[24px] tracking-[3%]">
                                                {products.Arrival[3].title}
                                            </h1>
                                            <p className="font-[Poppins] font-[400] text-[20px] sm:text-[16px] sm:leading-[21px] tracking-[3%]">
                                                {products.Arrival[3].description}
                                            </p>
                                            <Link
                                                to={`/product/${products.Arrival[3].id}`}
                                                className="sm:h-[24px] sm:w-[81px] font-[Poppins] font-[400] text-[16px] sm:text-[16px] underline underline-offset-[4px] decoration-[gray] hover:text-[var(--card-color)] transition-colors">
                                                Shop Now
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section></div>
    )
}
