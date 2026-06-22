

function OrderSummery() {

    return (
        <>
            <div className="grid place-items-center min-h-screen">
                <div className="w-70 h-95 bg-[#141414] shadow-lg rounded-lg border text-white p-4">

                    <div className="flex text-3xl font-bold">
                        <h1 className="pr-3 ">Order</h1>
                        <h1 className="text-[#D4AF37]">Summary</h1>
                    </div>

                    <div className="py-4">

                        <div className="flex justify-between items-center">
                            <h1 className="text-[#A0A0A0] text-lg">Subtotal (4 items)</h1>

                            <p className="">$2,026</p>

                        </div>

                        <div className="flex justify-between items-center">
                            <h1 className="text-[#A0A0A0] text-lg">Sale discount</h1>

                            <p className="text-green-400">- $71</p>
                        </div>

                        <div className="flex justify-between items-center">
                            <h1 className="text-[#A0A0A0] text-lg">Shipping</h1>

                            <p className="text-green-400">Free</p>
                        </div>

                    </div>

                    <hr className="" />

                    <div className="flex justify-between items-center py-6">
                        <h1 className="text-xl text-[#A0A0A0]">TOTAL</h1>

                        <p className="text-3xl text-[#D4AF37] font-bold">$1,813</p>
                    </div>

                    <div className="border rounded p-3 text-center bg-[#D4AF37] mb-2">

                        <button className="font-bold text-black ">BUY NOW</button>

                    </div>

                    <div className="border rounded p-3 text-center">

                        <button className="text-[#A0A0A0]">CONTINUE SHOPPING</button>

                    </div>

                   

                </div>
            </div>
        </>
    );
}

export default OrderSummery;