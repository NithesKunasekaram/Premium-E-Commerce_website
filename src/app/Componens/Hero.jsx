

function Hero() {

    return (
        <>
            <div className="h-screen bg-[#141414] flex justify-center ">

                <div className="text-white text-center mt-25">

                    <span className="border py-1 px-10 rounded text-[#D4AF37] text-xl font-semibold">NEW COLLECTION 2026</span>

                    <div className="my-5 text-6xl font-bold">

                        <h1 className="pb-1">Redefine Your</h1>
                        <h1 className=""> <span className="text-[#D4AF37]">Luxury</span> Experiene</h1>

                    </div>

                    <div className="text-lg pb-3 text-[#A0A0A0]">

                    <p className="">Curated premium products for those who demand nothing but the </p>
                    <p className="">finest in quality, craftsmanship and style.</p>

                    </div>

                    <div className="flex gap-4 justify-center text-medium my-7">

                        <button className="border py-3 px-10 rounded-lg bg-[#D4AF37] text-black font-bold hover:bg-[#F0D060]">SHOP NOW</button>

                        <button className="border py-3 px-10 rounded-lg text-[#D4AF37] hover:text-[#F0D060]">VIEW LOOKBOOK</button>
                    </div>

                    <div className="hidden md:flex flex justify-between my-15">

                        <div className="">
                            <h1 className="text-4xl font-bold text-[#D4AF37]">2.4k+</h1>
                            <p className="text-lg text-[#A0A0A0]">PRODUCTS</p>
                        </div>

                         <div className="">
                            <h1 className="text-4xl font-bold text-[#D4AF37]">98%</h1>
                            <p className="text-lg text-[#A0A0A0]">SATISFIED</p>
                        </div>

                         <div className="">
                            <h1 className="text-4xl font-bold text-[#D4AF37]">50+</h1>
                            <p className="text-lg text-[#A0A0A0]">BRANDS</p>
                        </div>

                    </div>

                </div>
            </div>
        </>
    );
}

export default Hero;