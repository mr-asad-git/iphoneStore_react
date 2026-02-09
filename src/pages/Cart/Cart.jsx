import React from 'react'

export const Cart = () => {
    return (
        <div className="all-data flex flex-col gap-[3rem] pt-[1rem] pb-[6rem] sm:py-[5rem]">
            <div className="bread-hold max-w-[31%]">
                <div className="breadcrumb flex justify-center items-center gap-2">
                    <a href="/">
                        <span className="font-[Poppins] font-[500] text-gray-400">Home /</span>
                    </a>
                    <span className="font-[Poppins] font-[400] text-black">Cart</span>
                </div>
            </div>

            {/* Cart table */}
            <div className="flex justify-center">
                <div className="table-div max-w-[75%] w-full">
                    <div className="overflow-x-auto sm:overflow-visible -mx-4 sm:mx-0">
                        <table className="min-w-[640px] sm:min-w-0 text-center table-auto w-full border-separate border-spacing-y-10">
                            <thead>
                                <tr className="shadow-lg">
                                    <th className="py-5">Product</th>
                                    <th className="py-5">Price</th>
                                    <th className="py-5">Quantity</th>
                                    <th className="py-5">Subtotal</th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr className="bg-white shadow-lg">
                                    <td className="py-5">
                                        <div className="flex items-center gap-3 justify-center">
                                            <div className="prod-img relative">
                                                <img src="../../assets/images/card/cardImages/b1.png" className="w-[54px] h-[54px]" alt="Product" />
                                                <div className="notification-badge absolute top-[-5px] left-[1px] w-[15px] h-[15px] rounded-full p-1 bg-red-500 text-[12px] text-white flex justify-center items-center">
                                                    <button className="button">x</button>
                                                </div>
                                            </div>
                                            <p className="font-[Poppins] font-[500]">Men's Winter Coat</p>
                                        </div>
                                    </td>
                                    <td className="py-5">$100</td>
                                    <td className="py-5">
                                        <input type="number" min="1" defaultValue="1" className="w-[48px] h-[40px] border-2 border-gray-400 text-center" />
                                    </td>
                                    <td className="py-5">$100</td>
                                </tr>

                                <tr className="shadow-lg bg-white">
                                    <td className="py-5">
                                        <div className="flex items-center gap-3 justify-center">
                                            <div className="prod-img relative">
                                                <img src="../../assets/images/card/cardImages/b2.png" className="w-[54px] h-[54px]" alt="Product" />
                                                <div className="notification-badge absolute top-[-5px] left-[1px] w-[15px] h-[15px] rounded-full p-1 bg-red-500 text-[12px] text-white flex justify-center items-center">
                                                    <button className="button">x</button>
                                                </div>
                                            </div>
                                            <p className="font-[Poppins] font-[500]">Women's bag</p>
                                        </div>
                                    </td>
                                    <td className="py-5">$100</td>
                                    <td className="py-5">
                                        <input type="number" min="1" defaultValue="1" className="w-[48px] h-[40px] border-2 border-gray-400 text-center" />
                                    </td>
                                    <td className="py-5">$100</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Actions */}
                    <div className="wrap flex justify-between mt-4">
                        <button className="h-[38px] sm:h-[56px] rounded-[4px] w-[140px] sm:w-[170px] border-[1px] border-[#000] flex justify-center items-center">
                            <p className="font-[Poppins] text-[14px] sm:text-[16px] text-[#000] font-bold">Return to Shop</p>
                        </button>
                        <button className="h-[38px] sm:h-[56px] rounded-[4px] w-[140px] sm:w-[170px] border-[1px] border-[#000] flex justify-center items-center">
                            <p className="font-[Poppins] text-[14px] sm:text-[16px] text-[#000] font-bold">Update Cart</p>
                        </button>
                    </div>

                    {/* Checkout */}
                    <div className="checkout mt-[4rem] flex flex-col gap-10 sm:flex-row sm:justify-between">
                        <div className="coupon flex flex-row gap-5">
                            <input type="text" className="border-2 border-gray-400 h-[48px] w-[250px] sm:h-[56px] rounded-[4px] sm:w-[300px] indent-4" placeholder="Coupon Code" />
                            <button className="bg-red-500 rounded-[4px] font-[Poppins] font-[400] text-white text-[14px] w-[150px] h-[48px] sm:h-[56px] sm:w-[150px]">Apply Coupon</button>
                        </div>

                        <div className="main-checkout h-[324px] w-[370px] p-5 border-[2px] rounded-[4px] border-gray-700 flex flex-col text-start">
                            <h1 className="font-[Poppins] font-[500] text-[20px] text-[#000]">Cart Total</h1>
                            <div className="subtotal py-4 flex border-b border-gray-700 justify-between">
                                <p>Subtotal</p>
                                <p>$100</p>
                            </div>
                            <div className="shipping py-4 flex border-b border-gray-700 justify-between">
                                <p>Shipping</p>
                                <p>Free</p>
                            </div>
                            <div className="total py-4 flex justify-between">
                                <p>Total</p>
                                <p>$100</p>
                            </div>
                            <div className="check-button flex justify-center items-center">
                                <a href="/checkout">
                                    <button className="bg-red-500 rounded-[4px] font-[Poppins] font-[400] text-white h-[56px] w-[250px]">Proceed to checkout</button>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
