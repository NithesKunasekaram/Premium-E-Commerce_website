import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";



function Footer() {

    return (
        <>

            <div className="bg-[#0A0A0A] text-[#A0A0A0] border-y-2 border-[#9C7E1A] p-5">

                <div className="flex flex-wrap justify-between md:{flex justify-between items-center}">
                    <div className="text-center pb-2">© 2026 NEWTREND. All rights reserved.</div>

                    <div className="flex justify-center gap-5">

                        <div className="border p-2 rounded">
                            <FaFacebookSquare size={20} className=""/>
                        </div>

                        <div className="border p-2 rounded">
                            <FaInstagram size={20} className=""/>
                        </div>

                        <div className="border p-2 rounded">
                            <FaTiktok size={20} className=""/>
                        </div>

                        <div className="border p-2 rounded">
                            <FaXTwitter size={20} className=""/>
                        </div>


                    </div>
                </div>

                
            </div>

        </>

    );

}

export default Footer; 