import React from 'react'

// arrows
import leftArrow from "../../../assets/images/card/arrows/icons_arrow-left.svg"
import rightArrow from "../../../assets/images/card/arrows/icons arrow-right.svg"

// browse images 
import c1 from "../../../assets/images/card/cardImages/c1.svg"
import c2 from "../../../assets/images/card/cardImages/c2.svg"
import c3 from "../../../assets/images/card/cardImages/c3.svg"
import c4 from "../../../assets/images/card/cardImages/c4.svg"
import c5 from "../../../assets/images/card/cardImages/c5.svg"
import c6 from "../../../assets/images/card/cardImages/c6.svg"

const browseData = [
    {
        image: c1,
        title: "Phones"
    },
    {
        image: c2,
        title: "Computers"
    },
    {
        image: c3,
        title: "SmartWatch"
    },
    {
        image: c4,
        title: "Camera"
    },
    {
        image: c5,
        title: "Headphones"
    },
    {
        image: c6,
        title: "Gaming"
    }
]



export const Browse = () => {
    return (
        <div>
            <section className="browse-section flex justify-center items-center">
                <div className="browse-wrap flex flex-col gap-[40px] w-[90%] sm:w-[75%]">
                    <div className="browse-text flex flex-col gap-[24px]">
                        <div className="highlight flex items-center gap-2">
                            <div className="red-box h-[40px] w-[20px] bg-[var(--card-color)] rounded-[3px]"></div>
                            <p className="text-[var(--card-color)] font-[Poppins] font-[600] text-[14px] sm:text-[16px] font-bold">
                                Categories
                            </p>
                        </div>

                        <div className="text flex justify-between items-center">
                            <div className="browse-sales-title">
                                <h1 className="font-[Inter] font-[600] text-[24px] sm:text-[36px] tracking-wider">
                                    Browse By Category
                                </h1>
                            </div>
                            <div className="browse-navigation hidden sm:flex items-center gap-3">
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

                    <div className="browse-by-category-card grid grid-cols-2 sm:flex sm:gap-[30px] gap-4">
                        {browseData.map((browse, index) => (
                            <div key={index}
                                className="browse-card p-4 sm:p-5 cursor-pointer transition-all duration-300 hover:shadow-lg w-full sm:w-[170px] h-[120px] sm:h-[145px] outline outline-[1px] outline-gray-300 rounded-[6px] flex justify-center items-center">
                                <div className="card-data flex flex-col justify-center items-center gap-2 sm:gap-4">
                                    <img src={browse.image} alt="" className="h-[40px] sm:h-[50px]" />
                                    <p className="text-center font-[Poppins] font-[500] text-[14px] sm:text-[16px] text-[#000]">
                                        {browse.title}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="end flex justify-center items-center">
                        <hr className="mt-[2rem] text-gray-200 w-[100%]" />
                    </div>
                </div>
            </section>
        </div>
    )
}
