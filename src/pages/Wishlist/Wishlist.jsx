import React from 'react'
import { Link } from 'react-router-dom'

export const Wishlist = () => {
    return (
        <div>
            <section className="best-selling-section flex justify-center items-center">
                <div className="best-wrap w-[90%] sm:w-[75%] flex flex-col gap-[24px]">

                    <div className="best-text flex flex-col flex-wrap gap-[20px]">
                        <div className="text flex justify-between items-center gap-[16px]">
                            <div className="best-sales-title px-4">
                                <p className="font-[Poppins] font-[400] sm:text-[24px] text-[18px] tracking-wider">Wishlist (4)
                                </p>
                            </div>
                            <div className="best-button flex justify-center sm:justify-end lg:justify-center">
                                <button>
                                    <div
                                        className="button h-[38px] sm:h-[56px] rounded-[4px] w-[160px] sm:w-[200px] border-[1px] border-[#000] flex justify-center items-center">
                                        <p className="font-[Poppins] text-[14px] sm:text-[16px] text-[#000] font-bold">Move All
                                            To Bag</p>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="best-sales-card grid grid-cols-2 mt-[2rem] lg:grid-cols-4 gap-[20px] sm:gap-[40px]">

                        <div className="best-card p-3 cursor-pointer transition-all duration-300 hover:shadow-2xl group">

                            <div
                                className="card relative h-[200px] sm:h-[250px] w-full bg-[var(--color-light-gray)] flex justify-center items-center overflow-hidden">

                                <div className="actions">
                                    <div
                                        className="sale-tag absolute top-[12px] left-[12px] bg-[var(--card-color)] h-[26px] w-[55px] text-white rounded-[4px] flex justify-center items-center">
                                        <span className="font-[400] text-[12px] font-[Poppins]">-40%</span>
                                    </div>
                                    <div className="action-buttons absolute top-[12px] right-[12px] flex flex-col gap-[8px]">
                                        <button>
                                            <div
                                                className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                <img src="/assets/images/card/cardImages/delete.svg" alt="" />
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                <div
                                    className="card-img flex justify-center items-center w-[140px] sm:w-[190px] h-[140px] sm:h-[180px]">
                                    <img src="/assets/images/card/cardImages/b1.png" alt="" />
                                </div>

                                <Link to="#"
                                    className="hidden lg:flex absolute bottom-[-100%] left-0 w-full bg-black text-white sm:justify-center py-2 transition-all duration-300 group-hover:bottom-0">
                                    <p className="font-[Poppins] text-[14px] sm:text-[16px]">Add To Cart</p>
                                </Link>
                            </div>

                            <div className="card-details flex flex-col gap-[6px] pt-[12px]">
                                <div className="card-title font-[Poppins] font-[500] text-[17px] sm:text-[16px] text-[#000]">The
                                    North Coat
                                </div>
                                <div
                                    className="card-price font-[Poppins] font-[600] text-[16px] sm:text-[16px] text-[var(--card-color)]">
                                    $120 <span
                                        className="text-[#000] text-[14px] sm:text-[16px] pl-2 sm:pl-3 line-through">$160</span>
                                </div>

                            </div>


                        </div>

                        <div className="best-card p-3 cursor-pointer transition-all duration-300 hover:shadow-2xl group">

                            <div
                                className="card relative h-[200px] sm:h-[250px] w-full bg-[var(--color-light-gray)] flex justify-center items-center overflow-hidden">

                                <div className="actions">

                                    <div className="action-buttons absolute top-[12px] right-[12px] flex flex-col gap-[8px]">
                                        <button>
                                            <div
                                                className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                <img src="/assets/images/card/cardImages/delete.svg" alt="" />
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                <div
                                    className="card-img flex justify-center items-center w-[140px] sm:w-[190px] h-[140px] sm:h-[180px]">
                                    <img src="/assets/images/card/cardImages/b2.png" alt="" />
                                </div>

                                <Link to="#"
                                    className="hidden lg:flex absolute bottom-[-100%] left-0 w-full bg-black text-white sm:justify-center py-2 transition-all duration-300 group-hover:bottom-0">
                                    <p className="font-[Poppins] text-[14px] sm:text-[16px]">Add To Cart</p>
                                </Link>
                            </div>

                            <div className="card-details flex flex-col gap-[6px] pt-[12px]">
                                <div className="card-title font-[Poppins] text-[17px] font-[500] sm:text-[16px] text-[#000]">
                                    Gucci duffle bag</div>
                                <div
                                    className="card-price font-[Poppins] font-[600] text-[16px] sm:text-[16px] text-[var(--card-color)]">
                                    $120 <span
                                        className="text-[#000] text-[14px] sm:text-[16px] pl-2 sm:pl-3 line-through">$160</span>
                                </div>

                            </div>


                        </div>

                        <div className="best-card p-3 cursor-pointer transition-all duration-300 hover:shadow-2xl group">

                            <div
                                className="card relative h-[200px] sm:h-[250px] w-full bg-[var(--color-light-gray)] flex justify-center items-center overflow-hidden">

                                <div className="actions">

                                    <div className="action-buttons absolute top-[12px] right-[12px] flex flex-col gap-[8px]">
                                        <button>
                                            <div
                                                className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                <img src="/assets/images/card/cardImages/delete.svg" alt="" />
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                <div
                                    className="card-img flex justify-center items-center w-[140px] sm:w-[190px] h-[140px] sm:h-[180px]">
                                    <img src="/assets/images/card/cardImages/b3.png" alt="" />
                                </div>

                                <Link to="#"
                                    className="hidden lg:flex absolute bottom-[-100%] left-0 w-full bg-black text-white sm:justify-center py-2 transition-all duration-300 group-hover:bottom-0">
                                    <p className="font-[Poppins] text-[14px] sm:text-[16px]">Add To Cart</p>
                                </Link>
                            </div>

                            <div className="card-details flex flex-col gap-[6px] pt-[12px]">
                                <div className="card-title font-[Poppins] text-[17px] font-[500] sm:text-[16px] text-[#000]">
                                    RGB liquid CPU Cooler</div>
                                <div
                                    className="card-price font-[Poppins] font-[600] text-[16px] sm:text-[16px] text-[var(--card-color)]">
                                    $120 <span
                                        className="text-[#000] text-[14px] sm:text-[16px] pl-2 sm:pl-3 line-through">$160</span>
                                </div>

                            </div>


                        </div>

                        <div className="best-card p-3 cursor-pointer transition-all duration-300 hover:shadow-2xl group">

                            <div
                                className="card relative h-[200px] sm:h-[250px] w-full bg-[var(--color-light-gray)] flex justify-center items-center overflow-hidden">

                                <div className="actions">

                                    <div className="action-buttons absolute top-[12px] right-[12px] flex flex-col gap-[8px]">
                                        <button>
                                            <div
                                                className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                <img src="/assets/images/card/cardImages/delete.svg" alt="" />
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                <div
                                    className="card-img flex justify-center items-center w-[140px] sm:w-[190px] h-[140px] sm:h-[180px]">
                                    <img src="/assets/images/card/cardImages/b4.png" alt="" />
                                </div>

                                <Link to="#"
                                    className="hidden lg:flex absolute bottom-[-100%] left-0 w-full bg-black text-white sm:justify-center py-2 transition-all duration-300 group-hover:bottom-0">
                                    <p className="font-[Poppins] text-[14px] sm:text-[16px]">Add To Cart</p>
                                </Link>
                            </div>

                            <div className="card-details flex flex-col gap-[6px] pt-[12px]">
                                <div className="card-title font-[Poppins] text-[17px] font-[500] sm:text-[16px] text-[#000]">
                                    Small BookSelf
                                </div>
                                <div
                                    className="card-price font-[Poppins] font-[600] text-[16px] sm:text-[16px] text-[var(--card-color)]">
                                    $120 <span
                                        className="text-[#000] text-[14px] sm:text-[16px] pl-2 sm:pl-3 line-through">$160</span>
                                </div>

                            </div>


                        </div>
                    </div>

                    <div className="end flex justify-center items-center">
                        <hr className="mt-[2rem] mb-[2rem] w-[100%]" />
                    </div>
                </div>
            </section>

            {/* Just for You */}

            <section className="best-selling-section flex justify-center items-center">
                <div className="best-wrap w-[90%] sm:w-[75%] flex flex-col gap-[24px]">

                    <div className="best-text flex flex-col flex-wrap gap-[20px]">
                        <div className="text flex justify-between items-center gap-[16px]">
                            <div className="highlight flex items-center gap-2">
                                <div className="red-box h-[40px] w-[20px] bg-[var(--card-color)] rounded-[3px]"></div>
                                <p
                                    className="text-[var(--card-color)] font-[Poppins] font-600 text-[14px] sm:text-[16px] font-bold">
                                    Just For You</p>
                            </div>
                            <div className="best-button flex justify-center sm:justify-end lg:justify-center">
                                <button>
                                    <div
                                        className="button h-[38px] sm:h-[56px] rounded-[4px] w-[140px] sm:w-[159px] border-[1px] border-[#000] flex justify-center items-center ">
                                        <p className="font-[Poppins] text-[14px] sm:text-[16px] text-[#000] font-bold">See All
                                        </p>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="best-sales-card grid grid-cols-2 mt-[2rem] lg:grid-cols-4 gap-[20px] sm:gap-[40px]">

                        <div className="best-card p-3 cursor-pointer transition-all duration-300 hover:shadow-2xl group">

                            <div
                                className="card relative h-[200px] sm:h-[250px] w-full bg-[var(--color-light-gray)] flex justify-center items-center overflow-hidden">

                                <div className="actions">
                                    <div
                                        className="sale-tag absolute top-[12px] left-[12px] bg-[var(--card-color)] h-[26px] w-[55px] text-white rounded-[4px] flex justify-center items-center">
                                        <span className="font-[400] text-[12px] font-[Poppins]">-35%</span>
                                    </div>
                                    <div className="action-buttons absolute top-[12px] right-[12px] flex flex-col gap-[8px]">
                                        <button>
                                            <div
                                                className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                <img src="/assets/images/card/cardImages/view.svg" alt="" />
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                <div
                                    className="card-img flex justify-center items-center w-[140px] sm:w-[190px] h-[140px] sm:h-[180px]">
                                    <img src="/assets/images/card/cardImages/b1.png" alt="" />
                                </div>

                                <Link to="#"
                                    className="hidden lg:flex absolute bottom-[-100%] left-0 w-full bg-black text-white sm:justify-center py-2 transition-all duration-300 group-hover:bottom-0">
                                    <p className="font-[Poppins] text-[14px] sm:text-[16px]">Add To Cart</p>
                                </Link>
                            </div>

                            <div className="card-details flex flex-col gap-[6px] pt-[12px]">
                                <div className="card-title font-[Poppins] text-[17px] font-[500] sm:text-[16px] text-[#000]">
                                    The North Coat
                                </div>
                                <div
                                    className="card-price font-[Poppins] font-[600] text-[16px] sm:text-[16px] text-[var(--card-color)]">
                                    $120 <span
                                        className="text-[#000] text-[14px] sm:text-[16px] pl-2 sm:pl-3 line-through">$160</span>
                                </div>

                            </div>


                        </div>

                        <div className="best-card p-3 cursor-pointer transition-all duration-300 hover:shadow-2xl group">

                            <div
                                className="card relative h-[200px] sm:h-[250px] w-full bg-[var(--color-light-gray)] flex justify-center items-center overflow-hidden">

                                <div className="actions">

                                    <div className="action-buttons absolute top-[12px] right-[12px] flex flex-col gap-[8px]">
                                        <button>
                                            <div
                                                className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                <img src="/assets/images/card/cardImages/view.svg" alt="" />
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                <div
                                    className="card-img flex justify-center items-center w-[140px] sm:w-[190px] h-[140px] sm:h-[180px]">
                                    <img src="/assets/images/card/cardImages/b2.png" alt="" />
                                </div>

                                <Link to="#"
                                    className="hidden lg:flex absolute bottom-[-100%] left-0 w-full bg-black text-white sm:justify-center py-2 transition-all duration-300 group-hover:bottom-0">
                                    <p className="font-[Poppins] text-[14px] sm:text-[16px]">Add To Cart</p>
                                </Link>
                            </div>

                            <div className="card-details flex flex-col gap-[6px] pt-[12px]">
                                <div className="card-title font-[Poppins] text-[17px] font-[500] sm:text-[16px] text-[#000]">
                                    Gucci duffle bag</div>
                                <div
                                    className="card-price font-[Poppins] font-[600] text-[16px] sm:text-[16px] text-[var(--card-color)]">
                                    $120 <span
                                        className="text-[#000] text-[14px] sm:text-[16px] pl-2 sm:pl-3 line-through">$160</span>
                                </div>

                            </div>


                        </div>

                        <div className="best-card p-3 cursor-pointer transition-all duration-300 hover:shadow-2xl group">

                            <div
                                className="card relative h-[200px] sm:h-[250px] w-full bg-[var(--color-light-gray)] flex justify-center items-center overflow-hidden">

                                <div className="actions">
                                    <div
                                        className="sale-tag absolute top-[12px] left-[12px] bg-[var(--green-color)] h-[26px] w-[55px] text-white rounded-[4px] flex justify-center items-center">
                                        <span className="font-[400] text-[12px] font-[Poppins] text-white">NEW!</span>
                                    </div>
                                    <div className="action-buttons absolute top-[12px] right-[12px] flex flex-col gap-[8px]">
                                        <button>
                                            <div
                                                className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                <img src="/assets/images/card/cardImages/view.svg" alt="" />
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                <div
                                    className="card-img flex justify-center items-center w-[140px] sm:w-[190px] h-[140px] sm:h-[180px]">
                                    <img src="/assets/images/card/cardImages/b3.png" alt="" />
                                </div>

                                <Link to="#"
                                    className="hidden lg:flex absolute bottom-[-100%] left-0 w-full bg-black text-white sm:justify-center py-2 transition-all duration-300 group-hover:bottom-0">
                                    <p className="font-[Poppins] text-[14px] sm:text-[16px]">Add To Cart</p>
                                </Link>
                            </div>

                            <div className="card-details flex flex-col gap-[6px] pt-[12px]">
                                <div className="card-title font-[Poppins] text-[17px] font-[500] sm:text-[16px] text-[#000]">
                                    RGB liquid CPU Cooler</div>
                                <div
                                    className="card-price font-[Poppins] font-[600] text-[16px] sm:text-[16px] text-[var(--card-color)]">
                                    $120 <span
                                        className="text-[#000] text-[14px] sm:text-[16px] pl-2 sm:pl-3 line-through">$160</span>
                                </div>

                            </div>


                        </div>

                        <div className="best-card p-3 cursor-pointer transition-all duration-300 hover:shadow-2xl group">

                            <div
                                className="card relative h-[200px] sm:h-[250px] w-full bg-[var(--color-light-gray)] flex justify-center items-center overflow-hidden">

                                <div className="actions">

                                    <div className="action-buttons absolute top-[12px] right-[12px] flex flex-col gap-[8px]">
                                        <button>
                                            <div
                                                className="bg-white h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] rounded-full flex justify-center items-center">
                                                <img src="/assets/images/card/cardImages/view.svg" alt="" />
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                <div
                                    className="card-img flex justify-center items-center w-[140px] sm:w-[190px] h-[140px] sm:h-[180px]">
                                    <img src="/assets/images/card/cardImages/b4.png" alt="" />
                                </div>

                                <Link to="#"
                                    className="hidden lg:flex absolute bottom-[-100%] left-0 w-full bg-black text-white sm:justify-center py-2 transition-all duration-300 group-hover:bottom-0">
                                    <p className="font-[Poppins] text-[14px] sm:text-[16px]">Add To Cart</p>
                                </Link>
                            </div>

                            <div className="card-details flex flex-col gap-[6px] pt-[12px]">
                                <div className="card-title font-[Poppins] text-[17px] font-[500] sm:text-[16px] text-[#000]">
                                    Small BookSelf
                                </div>
                                <div
                                    className="card-price font-[Poppins] font-[600] text-[16px] sm:text-[16px] text-[var(--card-color)]">
                                    $120 <span
                                        className="text-[#000] text-[14px] sm:text-[16px] pl-2 sm:pl-3 line-through">$160</span>
                                </div>

                            </div>


                        </div>
                    </div>

                    <div className="end flex justify-center items-center">
                        <hr className="mt-[2rem] mb-[2rem] w-[100%]" />
                    </div>
                </div>
            </section>
        </div>
    )
}
