import React from 'react'
import { useCart } from "../../context/CartContext";
import editData from "/assets/images/card/cardImages/edit.png"

export const Checkout = ({ setIsCartOpen }) => {
    const { Cart, setCart, addToCart, removeFromCart, price } = useCart();


    return (
        <div className="all-data flex flex-col gap-[3rem] pt-[1rem] sm:pb-[10rem] sm:py-[5rem]">
            <div className="bread-hold flex justify-center items-center max-w-[80%] sm:max-w-[50%]">
                <div className="breadcrumb flex flex-row items-center gap-2 pl-[3rem] sm:pl-[0]">
                    <span className="font-[Poppins] font-[500] text-[12px] sm:text-[14px] text-gray-400">
                        <a href="/account">Account</a> / My Account / Product / <a href="/cart">View Cart /</a>
                        <span className="font-[Poppins] font-[500] text-[12px] sm:text-[14px] text-black">CheckOut</span>
                    </span>
                </div>
            </div>

            <div className="check-heading flex justify-center">
                <div className="heading flex justify-center sm:justify-start w-[78%]">
                    <h1 className="text-left font-[Inter] font-[500] text-[36px] tracking-[4%] leading-[30px] flex">Billing Details</h1>
                </div>
            </div>

            <div className="check-heading flex justify-center">
                <div className="heading w-[100%] flex flex-col justify-around sm:flex-row gap-[60px] px-[6rem] pb-[10rem] sm:pb-[0]">
                    <div className="billing-details flex justify-center w-full">
                        <div className="billing-details-form items-center">
                            <form className="flex flex-col w-full gap-[32px]">
                                <div className="form-group flex flex-col gap-1">
                                    <label className="font-[Poppins] font-[500] text-[16px] text-gray-400">First Name <span className="text-red-500">*</span></label>
                                    <input type="text" className="font-[Poppins] font-[500] w-[350px] sm:w-[470px] h-[50px] bg-gray-100 rounded-[4px] outline-none indent-3" />
                                </div>
                                <div className="form-group flex flex-col gap-1">
                                    <label className="font-[Poppins] font-[500] text-[16px] text-gray-400">Company Name</label>
                                    <input type="text" className="font-[Poppins] font-[500] w-[350px] sm:w-[470px] h-[50px] bg-gray-100 rounded-[4px] outline-none indent-3" />
                                </div>
                                <div className="form-group flex flex-col gap-1">``
                                    <label className="font-[Poppins] font-[500] text-[16px] text-gray-400">Street Address <span className="text-red-500">*</span></label>
                                    <input type="text" className="font-[Poppins] font-[500] w-[350px] sm:w-[470px] h-[50px] bg-gray-100 rounded-[4px] outline-none indent-3" />
                                </div>
                                <div className="form-group flex flex-col gap-1">
                                    <label className="font-[Poppins] font-[500] text-[16px] text-gray-400">Apartment, floor, etc. (optional)</label>
                                    <input type="text" className="font-[Poppins] font-[500] w-[350px] sm:w-[470px] h-[50px] bg-gray-100 rounded-[4px] outline-none indent-3" />
                                </div>
                                <div className="form-group flex flex-col gap-1">
                                    <label className="font-[Poppins] font-[500] text-[16px] text-gray-400">Town/City <span className="text-red-500">*</span></label>
                                    <input type="text" className="font-[Poppins] font-[500] w-[350px] sm:w-[470px] h-[50px] bg-gray-100 rounded-[4px] outline-none indent-3" />
                                </div>
                                <div className="form-group flex flex-col gap-1">
                                    <label className="font-[Poppins] font-[500] text-[16px] text-gray-400">Phone Number <span className="text-red-500">*</span></label>
                                    <input type="text" className="font-[Poppins] font-[500] w-[350px] sm:w-[470px] h-[50px] bg-gray-100 rounded-[4px] outline-none indent-3" />
                                </div>
                                <div className="form-group flex flex-col gap-1">
                                    <label className="font-[Poppins] font-[500] text-[16px] text-gray-400">Email Address <span className="text-red-500">*</span></label>
                                    <input type="text" className="font-[Poppins] font-[500] w-[350px] sm:w-[470px] h-[50px] bg-gray-100 rounded-[4px] outline-none indent-3" />
                                </div>
                                <div className="checkbox flex justify-left items-center gap-2">
                                    <label className="flex items-center cursor-pointer">
                                        <input type="checkbox" className="hidden peer" />
                                        <span className="w-[20px] h-[20px] rounded-[4px] border-2 border-gray-400 flex items-center justify-center peer-checked:bg-red-500 peer-checked:border-red-500">
                                            <svg className="peer-checked:block w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </span>
                                    </label>
                                    <label className="font-[Poppins] font-[500] text-[14px] sm:text-[16px] text-black">Save this information for faster check-out next time</label>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="product-details pb-[3rem] sm:pb-[0] shadow-lg sm:shadow-none px-[20px] w-full">
                        <div className="products-display relative flex flex-col gap-[30px]">
                            <div className="product-added flex flex-col py-8 px-[20px] sm:py-8 sm:px-10 gap-10 font-[Poppins] text-[16px] font-[500]">
                                {Cart.length > 0 ? Cart.map((item) => (
                                    <div key={item.id} className="flex items-center gap-4">
                                        <img className="w-[48px] h-[42px] object-contain" src={item.image} alt="Product" />
                                        <p className="flex-1">{item.title} (x{item.cartQuantity})</p>
                                        <p className="text-[16px] font-[500]">{item.price}</p>
                                    </div>
                                )) : (<div>No items in the cart</div>)}
                            </div>
                            <div onClick={() => setIsCartOpen(true)} className="edit cart-toggle absolute right-0 top-0">
                                <img className='h-[25px] w-[25px] object-contain' src={editData} alt="Edit Cart" />
                            </div>

                            {Cart.length > 0 && (
                                <div className="product-bill flex flex-col px-10 gap-4 font-[Poppins] font-[400]">
                                    <div className="flex justify-between border-b-2 border-gray-600 h-10">
                                        <p>SubTotal:</p>
                                        <p>${price()}</p>
                                    </div>
                                    <div className="flex justify-between border-b-2 border-gray-600 h-10">
                                        <p>Shipping:</p>
                                        <p>Free</p>
                                    </div>
                                    <div className="flex justify-between border-b-2 border-gray-600 h-10">
                                        <p>Total:</p>
                                        <p>${price()}</p>
                                    </div>
                                </div>
                            )}
                            {Cart.length === 0 && (<div className="product-bill flex flex-col px-10 gap-4 font-[Poppins] font-[400]">
                                <div className="flex justify-between border-b-2 border-gray-600 h-10">
                                    <p>SubTotal:</p>
                                    <p>${price.price > 0 ? price.price : 0}</p>
                                </div>
                                <div className="flex justify-between border-b-2 border-gray-600 h-10">
                                    <p>Shipping:</p>
                                    <p>Free</p>
                                </div>
                                <div className="flex justify-between border-b-2 border-gray-600 h-10">
                                    <p>Total:</p>
                                    <p>${price.price > 0 ? price.price : 0}</p>
                                </div>
                            </div>)}

                            <div className="product-bill flex flex-col px-10 gap-6 font-[Poppins]">
                                <label className="flex justify-between items-center cursor-pointer gap-4">
                                    <div className="flex items-center gap-3">
                                        <input type="radio" name="payment" value="bank" className="appearance-none w-6 h-6 border-2 border-black rounded-full flex-shrink-0 checked:bg-white checked:border-2 checked:border-black checked:[background-image:radial-gradient(circle,_black_40%,_transparent_50%)] checked:bg-center checked:bg-no-repeat" />
                                        <span className="text-sm font-[500]">Bank</span>
                                    </div>
                                    <div className="payment-methods flex gap-2">
                                        <img src="/assets/images/card/payImages/Bkash.svg" alt="Bkash" />
                                        <img src="/assets/images/card/payImages/Visa.svg" alt="Visa" />
                                        <img src="/assets/images/card/payImages/Mastercard.svg" alt="Mastercard" />
                                        <img src="/assets/images/card/payImages/Nagad.svg" alt="Nagad" />
                                    </div>
                                </label>
                                <label className="flex justify-between items-center cursor-pointer gap-4">
                                    <div className="flex items-center gap-3">
                                        <input type="radio" name="payment" value="cod" className="appearance-none w-6 h-6 border-2 border-black rounded-full flex-shrink-0 checked:bg-white checked:border-2 checked:border-black checked:[background-image:radial-gradient(circle,_black_40%,_transparent_50%)] checked:bg-center checked:bg-no-repeat" />
                                        <span className="text-sm font-[500]">Cash on Delivery</span>
                                    </div>
                                </label>
                            </div>

                            <div className="coupon flex flex-row px-10 sm:flex-row gap-5">
                                <input type="text" className="border-2 border-gray-400 h-[48px] w-[250px] sm:h-[56px] rounded-[4px] sm:w-[300px] indent-4" placeholder="Coupon Code" />
                                <button className="bg-red-500 rounded-[4px] font-[Poppins] font-[400] text-white text-[14px] w-[150px] h-[48px] sm:h-[56px] sm:w-[150px]">Apply</button>
                            </div>

                            <div className="order-place-button flex justify-center sm:px-10">
                                <button className="bg-red-500 rounded-[4px] font-[Poppins] font-[400] text-white text-[14px] w-[150px] h-[48px] sm:h-[56px] sm:w-[150px]">Place Order</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
