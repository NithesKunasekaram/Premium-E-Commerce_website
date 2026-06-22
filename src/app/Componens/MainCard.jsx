import Image from "next/image";

import { FaRegHeart } from "react-icons/fa";


function MainCard() {

  return (

    <div className="grid place-items-center min-h-screen ">

      <div className="absolute inset-0"></div>

      <div className="w-80 h-250 md:w-170 md:h-120 bg-[#141414] shadow-lg rounded-lg border text-white transition hover:scale-120">

        <div className="grid grid-cols-1 md:grid-cols-3 p-5">

          <div className="p-2">
            <img src="/bag1.webp" alt="" className="h-50 w-full object-cover rounded-xl" />
          </div>

          <div className="col-span-2 px-8">

            <div className="flex gap-4 items-center pb-4">
              <p className="border rounded px-2 text-[#D4AF37] font-semibold">WATCHES · CHRONOGRAPH</p>
              <p className="border rounded px-2 bg-red-500 font-semibold">18% OFF</p>
            </div>

            <div className="text-4xl pb-4 font-bold">
              <h1 className="">Gold Chronograph</h1>
              <h1 className="text-[#D4AF37]">Elite Edition</h1>
            </div>

            <div className="flex flex-wrap gap-4 font-semibold items-center pb-4">
              <p className="text-[#D4AF37]">★★★★★</p>

              <p className="">4.9</p>

              <p className="text-[#A0A0A0]">128 reviews</p>

              <p className="text-green-400">In Stock (12 left)</p>

            </div>

            <hr className="text-[#A0A0A0]" />

            <div className="flex flex-wrap gap-6 py-4 items-end ">

              <h1 className="text-[#D4AF37] text-3xl font-semibold">$1,299</h1>
              <p className="text-xl text-[#A0A0A0] font-semibold">$1,599</p>
              <span className="bg-blue-900 font-semibold">Save $300</span>

            </div>

            <div className="text-[#A0A0A0]">
              <h1 className="">SIZE</h1>

              <div className="flex flex-wrap gap-4 py-3">
                <button className="border rounded px-2">40mm</button>
                <button className="border rounded px-2">42mm</button>
                <button className="border rounded px-2">44mm</button>
                <button className="border rounded px-2">46mm</button>
              </div>
            </div>

            <div className="flex flex-wrap justify-between gap-3 md:gap-1 py-4 items-center">

              <div className="flex font-bold">
                <button className="border border-[#A0A0A0] rounded-l p-2 px-3 ">-</button>
                <button className="border border-[#A0A0A0]  p-2 px-3">0</button>
                <button className="border border-[#A0A0A0]  rounded-r p-2 px-3">+</button>
              </div>

              <div className="">
                <button className="border rounded p-2 px-12 bg-[#D4AF37] text-black font-bold">ADD TO CART</button>
              </div>

              <div className="border border-[#A0A0A0] rounded p-2">
                <FaRegHeart size={20} className=""/>
              </div>

            </div>

            <div className="">
              <button className="px-5 py-2 text-[#D4AF37] font-semibold hover:text-[#F0D060] border rounded p-2 w-full">BUY IT NOW</button>
            </div>





          </div>

        </div>

      </div>
    </div>

  );
}

export default MainCard;