import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "../App.css";
import { CartSidebar } from "./CartSidebar";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import products from "../mui/products";

//images
const language = "/assets/images/topnavImg/langauge.png";
const search = "/assets/images/mainNav/search.svg";
const cart = "/assets/images/mainNav/cart.svg";
const user = "/assets/images/mainNav/user.svg";
const menu = "/assets/images/mainNav/menu.svg";


export const Header = ({ isCartOpen, setIsCartOpen }) => {

    const { wishlist, setWishlist } = useWishlist();
    const { Cart, setCart } = useCart();
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const profileBtnRef = useRef(null);
    const menuBtnRef = useRef(null);
    const profileDropdownRef = useRef(null);
    const menuDropdownRef = useRef(null);

    const toggleProfile = (e) => {
        e.stopPropagation();
        setIsMenuOpen(false); // Close menu when opening profile
        setIsProfileOpen((prev) => !prev);
    };

    const toggleMenu = (e) => {
        e.stopPropagation();
        setIsProfileOpen(false); // Close profile when opening menu
        setIsMenuOpen((prev) => !prev);
    };

    useEffect(() => {
        const handleOutsideClick = (e) => {
            // Check Profile click outside
            if (
                profileBtnRef.current &&
                profileDropdownRef.current &&
                !profileBtnRef.current.contains(e.target) &&
                !profileDropdownRef.current.contains(e.target)
            ) {
                setIsProfileOpen(false);
            }
            // Check Menu click outside
            if (
                menuBtnRef.current &&
                menuDropdownRef.current &&
                !menuBtnRef.current.contains(e.target) &&
                !menuDropdownRef.current.contains(e.target)
            ) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener("click", handleOutsideClick);
        return () => document.removeEventListener("click", handleOutsideClick);
    }, []);

    const navItems = [
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
        { name: "About", path: "/about" },
        { name: "Wishlist", path: "/wishlist" },
        { name: "Sign Up", path: "/signup" },
    ];

    const userbuttons = ["Manage My Account", "My Order", "My Cancellations", "My Reviews", "Logout"];

    return (
        <div>
            <div className="topHeader bg-black w-full h-12 text-center flex justify-between items-center px-4 sm:justify-center">
                <p className="text-[var(--font-color)] text-[10px] leading-tight whitespace-nowrap overflow-hidden flex justify-center sm:text-sm font-[Poppins] font-[400]">
                    Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
                    <button className="font-bold font-[Poppins] font-[400] ml-2 underline">
                        ShopNow
                    </button>
                </p>

                <div className="language-select hidden sm:flex justify-center items-center sm:relative sm:left-[15rem]">
                    <img className="h-5 w-5 sm:h-8 sm:w-8" src={language} alt="" />
                    <select
                        className="bg-black text-white outline-none text-xs sm:text-sm"
                        name="language"
                        id="language"
                    >
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                    </select>
                </div>
            </div>
            <div className="mainNav w-full border-b border-gray-200">
                <div className="flex items-center justify-between px-4 py-3 sm:px-[8%] sm:py-6">
                    <Link to="/" className="font-Inter font-bold text-[27px] sm:text-2xl">
                        Exclusive
                    </Link>
                    <div className="flex items-center gap-3 sm:hidden">
                        <div className="rounded bg-[var(--color-light-gray)] p-1">
                            <div className="flex items-center gap-2">
                                <input
                                    type="text"
                                    className="outline-none w-[8rem] h-[2rem] bg-[var(--color-light-gray)] indent-2 text-xs placeholder-black"
                                    placeholder="Search"
                                />
                                <img src={search} alt="Search" />
                            </div>
                        </div>
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative cart-toggle"
                        >
                            {Cart.length > 0 && (
                                <div className="notification-badge absolute top-[-5px] right-[-5px] w-[15px] h-[15px] rounded-full p-1 bg-[var(--card-color)] text-[12px] text-white flex justify-center items-center">
                                    {Cart.length}
                                </div>
                            )}
                            <img className="h-6 w-6" src={cart} alt="Cart" />
                        </button>

                        <div className="relative inline-block text-left profileWrapper">
                            <button
                                ref={profileBtnRef}
                                onClick={toggleProfile}
                                className="flex items-center cursor-pointer"
                            >
                                <img className="h-8 w-8" src={user} alt="Profile" />
                            </button>

                            <div
                                ref={profileDropdownRef}
                                className={`absolute right-0 z-50 mt-2 w-52 rounded-md border border-gray-200 bg-white shadow-lg transition-all duration-150 origin-top-right ${isProfileOpen ? "opacity-100 visible scale-100" : "opacity-0 invisible scale-95"}`}
                            >
                                {userbuttons.map((userbutton, index) => (
                                    <ul className="py-1 text-sm text-gray-700" key={index}>
                                        <li>
                                            <Link
                                                to={userbutton === "Manage My Account" ? "/account" : "#"}
                                                className="block px-4 py-2 hover:bg-gray-100"
                                                onClick={() => setIsProfileOpen(false)}
                                            >
                                                {userbutton}
                                            </Link>
                                        </li>
                                    </ul>
                                ))}
                            </div>
                        </div>

                        <div className="relative inline-block text-left profileWrapper">
                            <button
                                ref={menuBtnRef}
                                onClick={toggleMenu}
                                className="flex items-center"
                            >
                                <img className="h-8 w-8" src={menu} alt="Menu" />
                            </button>

                            <div
                                ref={menuDropdownRef}
                                className={`absolute right-0 z-50 mt-2 w-52 rounded-md border border-gray-200 bg-white shadow-lg transition-all duration-150 origin-top-right ${isMenuOpen ? "opacity-100 visible scale-100" : "opacity-0 invisible scale-95"}`}
                            >
                                <ul className="py-1 text-sm text-gray-700">
                                    {navItems.map((item) => item.name === "Wishlist" ? (
                                        <li key={item.path}>
                                            <NavLink
                                                to={item.path}
                                                className={({ isActive }) => `block px-4 py-2 hover:bg-gray-100 ${isActive ? "underline underline-offset-4" : ""}`}
                                                onClick={() => setIsMenuOpen(false)}>
                                                <div className="flex justify-start items-center">
                                                    <p>{item.name}</p>
                                                    &nbsp; &nbsp;
                                                    <span className="rounded-div bg-[var(--card-color)] text-white text-[10px] px-[6px] py-[2px] rounded-full">{wishlist.length}</span>
                                                </div>
                                            </NavLink>
                                        </li>
                                    ) : (
                                        <li key={item.path}>
                                            <NavLink
                                                to={item.path}
                                                className={({ isActive }) => `block px-4 py-2 hover:bg-gray-100 ${isActive ? "underline underline-offset-4" : ""}`}
                                                onClick={() => setIsMenuOpen(false)}
                                            >
                                                {item.name}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="hidden sm:flex sm:items-center sm:gap-10">
                        <ul className="flex items-center gap-10">
                            {navItems.map((item) => (
                                <li key={item.path}>
                                    <NavLink
                                        to={item.path}
                                        className={({ isActive }) => `underline-offset-8 font-[Poppins] font-[500] ${isActive ? "underline" : ""}`}
                                    >
                                        {item.name}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                        <div className="rounded bg-[var(--color-light-gray)] p-2">
                            <div className="flex items-center gap-3">
                                <input
                                    type="text"
                                    className="outline-none w-[13rem] bg-[var(--color-light-gray)] indent-3 text-sm placeholder-black"
                                    placeholder="What are you looking for ?"
                                />
                                <img src={search} alt="" />
                            </div>
                        </div>
                        <div className="flex items-center gap-5">
                            <button className="hidden sm:block relative">
                                {wishlist.length > 0 && (
                                    <div className="notification-badge absolute top-[-5px] right-[-5px] w-[15px] h-[15px] rounded-full p-1 bg-[var(--card-color)] text-[12px] text-white flex justify-center items-center">
                                        {wishlist.length}
                                    </div>
                                )}
                                <Link to="wishlist">
                                    <img className="h-5 w-5" src={products.wishlistImage} alt="Wishlist" />
                                </Link>
                            </button>
                            <button
                                onClick={() => setIsCartOpen(true)}
                                className="relative hover:cursor-pointer cart-toggle"
                            >
                                {Cart.length > 0 && (
                                    <div className="notification-badge absolute top-[-5px] right-[-5px] w-[15px] h-[15px] rounded-full p-1 bg-[var(--card-color)] text-[12px] text-white flex justify-center items-center">
                                        {Cart.length}
                                    </div>
                                )}
                                <img className="h-6 w-6" src={cart} alt="Cart" />
                            </button>
                            <div className="relative inline-block text-left z-10">
                                <button
                                    id="profileToggleDesktop"
                                    ref={profileBtnRef}
                                    onClick={toggleProfile}
                                    className="flex items-center focus:outline-none hover:cursor-pointer"
                                >
                                    <img src={user} className="h-8 w-8" alt="Profile" />
                                </button>

                                <div
                                    id="profileDropdownDesktop"
                                    ref={profileDropdownRef}
                                    className={`absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg transition-all duration-200 origin-top ${isProfileOpen ? "opacity-100 visible scale-100" : "opacity-0 invisible scale-95"}`}
                                >
                                    {userbuttons.map((userbutton, index) => (
                                        <ul key={index} className="divide-y divide-gray-100">
                                            <li>
                                                <Link
                                                    to={userbutton === "Manage My Account" ? "/account" : "#"}
                                                    className="block px-4 py-2 text-sm hover:bg-gray-100"
                                                    onClick={() => setIsProfileOpen(false)}
                                                >
                                                    {userbutton}
                                                </Link>
                                            </li>
                                        </ul>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cart Sidebar */}
            <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </div>
    );
};
