import React from 'react'

import s1 from "../../../assets/images/card/cardImages/Services1.svg"
import s2 from "../../../assets/images/card/cardImages/Services2.svg"
import s3 from "../../../assets/images/card/cardImages/Services3.svg"

const ServiceData = [
    {
        title: "FREE AND FAST DELIVERY",
        description: "Free delivery for all orders over $140",
        image: s1
    },
    {
        title: "24/7 CUSTOMER SERVICE",
        description: "Friendly 24/7 customer support",
        image: s2
    },
    {
        title: "MONEY BACK GUARANTEE",
        description: "We return money within 30 days",
        image: s3
    }
]

export const Services = () => {
    return (
        <div>
            <section className="three-L's w-full">
                <div className="L flex flex-col sm:flex-row sm:justify-center gap-[88px] items-center">
                    {ServiceData.map((item, index) => (
                        <div key={index} className="l flex flex-col justify-center items-center gap-[24px]">
                            <img className="w-[80px] h-[80px] sm:w-[80px] sm:h-[80px]" src={item.image}
                                alt="" />
                            <div className="l-text flex flex-col justify-center items-center">
                                <h1 className="font-[Inter] font-[600] text-[18px] sm:text-[20px] tracking-[3%]">
                                    {item.title}
                                </h1>
                                <p className="font-[Poppins] font-[400] sm:text-[14px] sm:leading-[21px] sm:text-[14px] tracking-[3%]">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
