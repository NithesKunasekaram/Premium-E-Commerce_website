import Image from "next/image";

import { FaXmark } from "react-icons/fa6";


function AddToCard() {

    return (
        <>
            <div className="grid place-items-center min-h-screen">
                <div className="md:w-180 md:h-55 bg-[#141414] shadow-lg rounded-lg border text-white">

                    <div className="grid grid-cols-1 md:grid-cols-4 p-5">

                        <div className="">
                            <img src="/watch1.webp" alt="" className="h-45 w-full rounded-xl border border-[#D4AF37]" />
                        </div>

                        <div className="col-span-2 px-4">

                            <p className="text-[#D4AF37] font-semibold ">WATCHES</p>

                            <h1 className="text-3xl font-bold pb-2">Gold Chronograph Elite Edition</h1>

                            <div className="pb-4">
                                <span className="border rounded px-4 text-[#A0A0A0]">Size: 40mm</span>
                            </div>

                            

                            <div className="flex gap-5 items-center">

                                <div className="flex font-bold">
                                    <button className="border border-[#A0A0A0] rounded-l px-3 ">-</button>
                                    <button className="border border-[#A0A0A0] px-3">0</button>
                                    <button className="border border-[#A0A0A0] rounded-r px-3">+</button>
                                </div>

                                <div className="flex border rounded px-4 items-center gap-3 text-[#A0A0A0]">

                                    <div className="">
                                        <FaXmark size={15} className="text-red-500" />
                                    </div>

                                    <p className="">REMOVE</p>
                                </div>

                            </div>



                        </div>

                        <div className="text-end md:pt-6 px-4 py-2">
                            <h1 className="text-[#D4AF37] font-bold text-4xl">$1,299</h1>
                            <p className="text-[#A0A0A0] text-xl">$1,499</p>
                        </div>

                    </div>

                </div>
            </div>

        </>
    );
}

export default AddToCard;