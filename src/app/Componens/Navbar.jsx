"use client";

import { useState } from "react";

import { FaHome } from "react-icons/fa";
import { FaEye } from "react-icons/fa6";
import { FaCartShopping } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";

import { FaSearch } from "react-icons/fa";




function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>

            <div className="bg-[#0A0A0A] md:flex justify-between items-center text-white border-y-2 border-[#9C7E1A] p-5">

                <div className="flex justify-between items-center">

                    {/* Logo */}
                    <div className="">

                        <></>

                        <h1 className="text-[#D4AF37] text-3xl font-bold ">NewTrend</h1>

                    </div>

                    <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
                        ☰
                    </button>

                </div>

                {/* navList */}
                <div className={`${isOpen ? "flex" : "hidden"} flex flex-col md:flex md:flex-row gap-4 text-[#A0A0A0]`}>

                   

                        <a href="#home" className="flex gap-1 items-center text-lg transition hover:scale-105 hover:text-[#D4AF37]">
                            <FaHome size={15} className="text-[#D4AF37]" />
                            Home
                        </a>

                        <a href="#about" className="flex gap-1 items-center text-lg transition hover:scale-105 hover:text-[#D4AF37]">
                            <FaEye size={15} className="text-[#D4AF37]" />
                            About
                        </a>

                        <a href="#shop" className="flex gap-1 items-center text-lg transition hover:scale-105 hover:text-[#D4AF37]">
                            <FaCartShopping size={15} className="text-[#D4AF37]" />
                            Shop
                        </a>

                        <a href="#contect" className="flex gap-1 items-center text-lg transition hover:scale-105 hover:text-[#D4AF37]">
                            <FaPhone size={15} className="text-[#D4AF37]" />
                            Contect
                        </a>

                


                </div>

                {/* buttons */}
                <div className="flex gap-4 items-center justify-center pt-4 md:pt-0">

                    <button className="border p-2 rounded text-[#A0A0A0]">
                        <FaSearch size={15} className="text-blue-500" />
                    </button>

                    <button className="border p-2 rounded text-[#A0A0A0]">
                        <FaCartShopping size={15} className="text-yellow-500" />
                    </button>

                    <button className="border rounded-lg px-5 py-2 text-[#D4AF37] font-semibold hover:text-[#F0D060]">
                        LogIn
                    </button>

                </div>
            </div>
        </>
    );
}

export default Navbar;