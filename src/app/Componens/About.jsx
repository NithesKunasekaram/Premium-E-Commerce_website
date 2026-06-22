import { FaTruck } from "react-icons/fa";
import { GiReturnArrow } from "react-icons/gi";
import { FcLock } from "react-icons/fc";

import { PiHandbagSimpleFill } from "react-icons/pi";
import { IoWatch } from "react-icons/io5";
import { GiRunningShoe } from "react-icons/gi";







function About() {

    return (
        <>
            <div id="about" className="p-10 border-t-1 border-[#9C7E1A]">

                <div className="text-white">
                    <p className="text-[#D4AF37] text-xl pb-2">FEATURED COLLECTION</p>
                    <h1 className="text-3xl font-bold">Trending <span className="text-[#D4AF37]">This Season</span> </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 py-8 text-white">

                    <div className="border rounded-xl">

                        <div className="bg-[#141414] rounded-t-xl border-b-1 h-40 ">
                            <div className="flex justify-center pt-15">
                                <PiHandbagSimpleFill size={50} className="text-pink-400" />
                            </div>
                        </div>

                        <div className="p-4">
                            <p className="text-[#D4AF37] ">HANDBAGS</p>
                            <h1 className="text-xl font-bold">Elite Leather Tote</h1>
                            <p className="text-xl text-[#D4AF37] font-bold">$349 <span className="text-[#A0A0A0] text-sm fold-light"> $420</span> </p>
                        </div>
                    </div>

                    <div className="border rounded-xl">

                        <div className="bg-[#141414] rounded-t-xl border-b-1 h-40">
                            <div className="bg-[#141414] rounded-t-xl border-b-1 h-40 ">
                                <div className="flex justify-center pt-15">
                                    <IoWatch size={50} className="text-blue-400" />
                                </div>
                            </div>
                        </div>

                        <div className="p-4">
                            <p className="text-[#D4AF37] ">WATCHES</p>
                            <h1 className="text-xl font-bold">Gold Chronograph</h1>
                            <p className="text-xl text-[#D4AF37] font-bold">$1,299 <span className="text-[#A0A0A0] text-sm fold-light"> $1,499</span> </p>
                        </div>
                    </div>

                    <div className="border rounded-xl">

                        <div className="bg-[#141414] rounded-t-xl border-b-1 h-40">
                            <div className="bg-[#141414] rounded-t-xl border-b-1 h-40 ">
                                <div className="flex justify-center pt-15">
                                    <GiRunningShoe size={50} className="text-green-400" />
                                </div>
                            </div>
                        </div>

                        <div className="p-4">
                            <p className="text-[#D4AF37] ">FOOTWEAR</p>
                            <h1 className="text-xl font-bold">Signature Snekers</h1>
                            <p className="text-xl text-[#D4AF37] font-bold">$189 <span className="text-[#A0A0A0] text-sm fold-light"> $199</span> </p>
                        </div>
                    </div>

                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 text-white">

                <div className="text-center border border-gray-700 p-15">

                    <div className="flex justify-center pb-2">
                        <FaTruck size={40} className="text-[#D4AF37]" />
                    </div>

                    <h1 className="text-[#D4AF37] text-xl font-bold pb-1">FREE SHIPPING</h1>

                    <p className="text-[#A0A0A0]">On all orders above $150. Express delivery available.</p>
                </div>

                <div className="text-center border border-gray-700 p-15">

                    <div className="flex justify-center pb-2">
                        <GiReturnArrow size={40} className="text-[#D4AF37]" />
                    </div>

                    <h1 className="text-[#D4AF37] text-xl font-bold pb-1">30-DAY RETURNS</h1>

                    <p className="text-[#A0A0A0]">Not satisfied? Return hassle-free within 30 Days. </p>
                </div>

                <div className="text-center border border-gray-700 p-15">
                    <div className="flex justify-center pb-2">
                        <FcLock size={45} className="text-[#D4AF37]" />
                    </div>

                    <h1 className="text-[#D4AF37] text-xl font-bold pb-1">SECURE PAYMENT</h1>

                    <p className="text-[#A0A0A0]">256-bit SSL encryption on all transactions.</p>
                </div>


            </div>

        </>
    );
}

export default About;