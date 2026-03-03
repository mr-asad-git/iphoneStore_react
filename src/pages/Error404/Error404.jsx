import React from 'react'
import { Link } from 'react-router-dom'

export const Error404 = () => {
    return (
        <div>

            <div className="bread-hold max-w-[31%] pt-[4rem]">
                <div className="breadcrumb flex justify-center items-center gap-2">
                    <Link to="/">
                        <span className="font-[Poppins] font-[500] text-gray-400">Home /</span>
                    </Link>
                    <span className="font-[Poppins] font-[400] text-black">404 Error</span></div>
            </div>
            <div className="all-data flex justify-center items-center h-[75vh] w-full ">

                <div className="wrap w-[100%]">
                    <div className="wrap w-full flex justify-center items-center">
                        <div className="error-message w-full h-full flex flex-col gap-[4rem] justify-center items-center">
                            <h1 className=" font-[Inter] text-[110px] font-[400] leading-[115px] tracking-[3%]">404 Not Found</h1>
                            <p className="font-[Inter] font-[400] text-[16px] leading-[24px] tracking-[3%]">Your visited page not
                                found.
                                You may go home page.</p>
                            <Link to="/">
                                <button
                                    className="bg-[var(--card-color)] rounded-[4px] font-[Poppins] font-[400] text-white text-[14px] w-[214px] h-[56px]">Back
                                    to home page</button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    )
}