import React from 'react'

export const ManageAccount = () => {
    return (
        <div>

            <div className="bread-hold w-full px-4 pt-[4rem] sm:px-[10%] font-[Poppins]">
                <div className="breadcrumb flex flex-row sm:flex-row sm:justify-between sm:items-center gap-2">
                    <div className="bread-route hidden sm:block text-sm sm:text-base">
                        <span className="font-[500] text-gray-400">Account /</span>
                        <span className="font-[400] text-black">My Account</span>
                    </div>
                    <div className="bread-user text-center text-lg sm:text-base">
                        <p className="font-[400]">Welcome!
                            <span className="font-[500] text-[var(--card-color)]">Mr. Asad Ullah</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* My Account */}

            <div className="account-div w-full py-[2rem] pb-[5rem] sm:pb-[10rem] flex justify-center sm:h-[100%]">
                <div className="account-wrap flex flex-col sm:flex-row w-full sm:w-[80%] gap-6">

                    <div className="account-nav hidden sm:block sm:flex sm:w-[30%] h-auto font-[Poppins] flex-col gap-4">
                        <h1 className="font-[500] text-[16px]">Manage My Account</h1>
                        <div className="manage-account ml-4 sm:ml-10 w-full sm:w-[60%] flex flex-col gap-2">
                            <p
                                className="font-[500] text-[16px] text-[var(--text-color)] hover:text-[var(--card-color)] cursor-pointer">
                                My profile</p>
                            <p
                                className="font-[500] text-[16px] text-[var(--text-color)] hover:text-[var(--card-color)] cursor-pointer">
                                Address Book</p>
                            <p
                                className="font-[500] text-[16px] text-[var(--text-color)] hover:text-[var(--card-color)] cursor-pointer">
                                My Payment Options</p>
                        </div>
                        <h1 className="font-[500] text-[16px]">My Orders</h1>
                        <div className="my-orders pl-4 sm:pl-10 w-full sm:w-[60%] flex flex-col gap-2">
                            <p
                                className="font-[500] text-[16px] text-[var(--text-color)] hover:text-[var(--card-color)] cursor-pointer">
                                My Returns</p>
                            <p
                                className="font-[500] text-[16px] text-[var(--text-color)] hover:text-[var(--card-color)] cursor-pointer">
                                My Cancellations</p>
                        </div>
                        <h1 className="font-[500] text-[16px]">My Wishlist</h1>
                    </div>

                    <div className="account-info w-full sm:w-[70%] shadow-lg rounded-md">
                        <div className="profile p-4 sm:py-10 sm:px-20 flex justify-center items-center">
                            <div className="profile-wrap flex flex-col gap-5 w-full">
                                <div className="profile-head flex flex-col gap-5">
                                    <h1 className="font-[500] text-lg sm:text-[20px] text-[var(--card-color)]">Edit Your Profile
                                    </h1>

                                    <form className="flex flex-col gap-8 w-full">

                                        <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 w-full">
                                            <div className="form-group flex flex-col gap-1 w-full sm:w-[330px]">
                                                <label
                                                    className="font-[Poppins] font-[500] text-sm sm:text-[16px] text-gray-400">First
                                                    Name</label>
                                                <input type="text"
                                                    className="font-[Poppins] font-[500] w-full h-[45px] sm:h-[50px] bg-[var(--color-light-gray)] rounded-[4px] outline-none indent-3"
                                                    placeholder="Muhammad" />
                                            </div>
                                            <div className="form-group flex flex-col gap-1 w-full sm:w-[330px]">
                                                <label
                                                    className="font-[Poppins] font-[500] text-sm sm:text-[16px] text-gray-400">Last
                                                    Name</label>
                                                <input type="text"
                                                    className="font-[Poppins] font-[500] w-full h-[45px] sm:h-[50px] bg-[var(--color-light-gray)] rounded-[4px] outline-none indent-3"
                                                    placeholder="Asad Ullah" />
                                            </div>
                                        </div>

                                        <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 w-full">
                                            <div className="form-group flex flex-col gap-1 w-full sm:w-[330px]">
                                                <label
                                                    className="font-[Poppins] font-[500] text-sm sm:text-[16px] text-gray-400">Email</label>
                                                <input type="text"
                                                    className="font-[Poppins] font-[500] w-full h-[45px] sm:h-[50px] bg-[var(--color-light-gray)] rounded-[4px] outline-none indent-3"
                                                    placeholder="buttasad569@gmail.com" />
                                            </div>
                                            <div className="form-group flex flex-col gap-1 w-full sm:w-[330px]">
                                                <label
                                                    className="font-[Poppins] font-[500] text-sm sm:text-[16px] text-gray-400">Address</label>
                                                <input type="text"
                                                    className="font-[Poppins] font-[500] w-full h-[45px] sm:h-[50px] bg-[var(--color-light-gray)] rounded-[4px] outline-none indent-3"
                                                    placeholder="House No. 123, Street No. 456, City, State - 123456" />
                                            </div>
                                        </div>

                                        <div className="form-group flex flex-col gap-5 w-full">
                                            <label
                                                className="font-[Poppins] font-[500] text-sm sm:text-[16px] text-gray-400">Password
                                                Changes</label>
                                            <input type="text"
                                                className="font-[Poppins] font-[500] w-full sm:w-[470px] h-[45px] sm:h-[50px] bg-[var(--color-light-gray)] rounded-[4px] outline-none indent-3"
                                                placeholder="Current Password" />
                                            <input type="text"
                                                className="font-[Poppins] font-[500] w-full sm:w-[470px] h-[45px] sm:h-[50px] bg-[var(--color-light-gray)] rounded-[4px] outline-none indent-3"
                                                placeholder="New Password" />
                                            <input type="text"
                                                className="font-[Poppins] font-[500] w-full sm:w-[470px] h-[45px] sm:h-[50px] bg-[var(--color-light-gray)] rounded-[4px] outline-none indent-3"
                                                placeholder="Confirm New Password" />
                                        </div>

                                        <div
                                            className="order-place-button flex flex-col flex-col-reverse sm:flex-row justify-end gap-4 sm:gap-8">
                                            <button
                                                className="rounded-[4px] font-[Poppins] font-[400] text-black text-[14px] w-full sm:w-[120px] h-[45px] sm:h-[56px]">Cancel</button>
                                            <button
                                                className="bg-[var(--card-color)] rounded-[4px] font-[Poppins] font-[400] text-white text-[14px] w-full sm:w-[214px] h-[45px] sm:h-[56px]">Save
                                                Changes</button>
                                        </div>

                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>



            </div>
        </div>
    )
}
