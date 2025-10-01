import React from 'react'
import { FaTwitter, FaFacebookF, FaPinterestP, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { FaChevronUp } from "react-icons/fa6";
import {
    FaLinkedinIn,
    FaGooglePlusG,
    FaFlickr
} from "react-icons/fa";
import awd1 from "../../assets/IMG/award5.png"
import awd2 from "../../assets/IMG/award6.png"
import awd3 from "../../assets/IMG/award7.png"


export default function Footer() {
    return (
        <footer className="bg-black text-gray-400">
            {/* Top Footer Section */}
            <div className="container mx-auto px-6 lg:px-16 py-10 grid grid-cols-1 md:grid-cols-3 gap-10">

                {/* Book Now */}
                <div>
                    <h3 className="text-lg text-purple-500 font-semibold mb-4 ">BOOK NOW!</h3>
                    <p className="mb-2 flex gap-2 place-items-center"><FaPhoneAlt /> +1800-222-3333</p>
                    <p className="mb-4 flex gap-2 place-items-center"> <FaEnvelope /> sales@hotelmastert.com</p>
                    <div className="flex space-x-4 text-gray-500 text-xl">
                        <FaFacebookF className="cursor-pointer hover:text-purple-600" />
                        <FaTwitter className="cursor-pointer hover:text-purple-500" />
                        <FaLinkedinIn className="cursor-pointer hover:text-purple-700" />
                        <FaGooglePlusG className="cursor-pointer hover:text-purple-600" />
                        <FaPinterestP className="cursor-pointer hover:text-purple-500" />
                        <FaFlickr className="cursor-pointer hover:text-purple-500" />
                    </div>
                </div>

                {/* Recent News */}
                <div>
                    <h3 className="text-lg font-semibold text-purple-500 mb-4">RECENT NEWS</h3>
                    <ul className="space-y-2 text-gray-400">
                        <li className="hover:underline cursor-pointer">Sem Porta Mollis Parturient</li>
                        <li className="hover:underline cursor-pointer">Nullam Lorem Mattis Purus</li>
                        <li className="hover:underline cursor-pointer">Nibh Sem Sit Ullamcorper</li>
                        <li className="hover:underline cursor-pointer">Donec luctus imperdiet</li>
                        <li className="hover:underline cursor-pointer">Magna pars studiorum</li>
                        <li className="hover:underline cursor-pointer">Sedial eiusmod tempor</li>
                    </ul>
                </div>

                {/* Our Awards */}
                <div>
                    <h3 className="text-lg font-semibold text-purple-500 mb-4">OUR AWARDS</h3>
                    <div className="flex flex-wrap items-center space-x-6 mb-4">
                        <img src={awd1} alt="award1" className="h-12" />
                        <img src={awd2} alt="award2" className="h-12" />
                        <img src={awd3} alt="award3" className="h-12" />
                    </div>
                    <p className="text-sm text-gray-400">
                        Maecenas sed diam eget risus varius blandit sit amet non magna. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Donec sed odio dui. Nullam id dolor id nibh ultricies vehicula ut id elit.
                    </p>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-black py-4">
                <div className="container mx-auto px-6 lg:px-16 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
                    <div className="flex space-x-6 mb-3 md:mb-0">
                        <a href="#" className="hover:underline">Home</a>
                        <a href="#" className="hover:underline">Booking</a>
                        <a href="#" className="hover:underline">About</a>
                        <a href="#" className="hover:underline">Contact</a>
                    </div>
                    <p>Copyright © 2015 All Right Reserved</p>
                    <div onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className=' fixed bottom-5 right-10 bg-purple-600 hover:bg-purple-700 p-4 text-white text-xl rounded-full' >
                        <FaChevronUp />
                    </div>
                </div>
            </div>
        </footer>
    )
}
