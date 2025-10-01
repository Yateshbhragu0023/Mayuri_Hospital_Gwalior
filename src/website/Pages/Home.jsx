import React from 'react'
import img from "../../assets/IMG/HeroIMG.webp"
import room1 from "../../assets/IMG/room1 (1).avif"
import room2 from "../../assets/IMG/room1 (2).avif"
import room3 from "../../assets/IMG/room1 (1).webp"
import room4 from "../../assets/IMG/hall2 (1).avif"
import room5 from "../../assets/IMG/hall2 (2).avif"
import room6 from "../../assets/IMG/hall2 (3).avif"
import room7 from "../../assets/IMG/HeroIMG.webp"
import TestemonialSlider from './TestemonialSlider'
import { FaWifi, FaSwimmer, FaDumbbell, FaConciergeBell, FaUtensils, FaCar, FaSpa, FaTv, FaPhoneAlt, FaEnvelope, FaTimes, FaTimesCircle, FaClock } from "react-icons/fa";
import { FaLocationPin } from 'react-icons/fa6'


export default function Home() {

    const bg = {
        backgroundImage: `url(${img})`,  // ✅ correct
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover" // optional, makes it fill
    }

    const rooms = [
        {
            id: 1,
            title: "Superior Room – Two Double Beds",
            img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
            link: "#",
        },
        {
            id: 2,
            title: "Junior Suite – One Single Bed",
            img: room1,
            link: "#",
        },
        {
            id: 3,
            title: "Grand Superior Room – Two King Beds",
            img: room2,
            link: "#",
        },
    ];

    const images = [
        room1,
        room2,
        room3,
        room4,
        room5,
        room6,
        room7,
        room3,

    ];

    const news = [
        {
            date: "3 Dec",
            title: "Magna pars studiorum",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        },
        {
            date: "3 Dec",
            title: "Sedial eiusmod tempor",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        },
        {
            date: "13 Nov",
            title: "Gallery Post Format Title",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        },
    ];
    const facilities = [
        { icon: <FaWifi />, title: "Free Wi-Fi", desc: "High-speed internet access throughout the hotel." },
        { icon: <FaSwimmer />, title: "Swimming Pool", desc: "Relax and refresh at our luxury outdoor pool." },
        { icon: <FaDumbbell />, title: "Fitness Center", desc: "Stay fit with our fully equipped gym facilities." },
        { icon: <FaConciergeBell />, title: "24/7 Room Service", desc: "Enjoy delicious meals and beverages anytime." },
        { icon: <FaUtensils />, title: "Restaurant & Bar", desc: "Multi-cuisine dining experience with a bar lounge." },
        { icon: <FaCar />, title: "Free Parking", desc: "Secure and spacious parking available for all guests." },
        { icon: <FaSpa />, title: "Spa & Wellness", desc: "Rejuvenate your mind and body at our spa." },
        { icon: <FaTv />, title: "Flat Screen TV", desc: "Smart TV entertainment in every room." },
    ];

    return (
        <>
            {/* Hero Section */}
            <section
                className="relative mt-10 h-screen bg-cover bg-center flex items-center justify-center text-white"
                style={bg}
            >
                <div className="absolute inset-0 bg-black/70"></div>

                <div className="relative z-10 text-center px-4">
                    <h2 className="text-lg md:text-xl font-light tracking-widest mb-2 text-purple-400/80 ">
                        WELCOME TO
                    </h2>
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
                        MAYURI HOTEL
                    </h1>
                    <p className="text-sm md:text-lg mb-6 text-gray-200">
                        The best hotel reservation In Your City Gwalior
                    </p>

                    <div className="flex justify-center gap-2 mt-4">
                        <button className="px-6 py-2 font-semibold rounded-md bg-purple-500 hover:bg-purple-600 transition text-white shadow-lg">
                            Book Now
                        </button>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-16 px-6 md:px-20 bg-gray-50 text-center">
                <h2 className="text-2xl md:text-3xl font-semibold uppercase tracking-wide mb-2 text-gray-800">
                    HOTEL MASTER’S ROOMS
                </h2>
                <a
                    href="#"
                    className="text-purple-500/80 hover:text-yellow-700 hover:underline font-medium inline-flex items-center mb-10"
                >
                    View All Rooms <span className="ml-2">→</span>
                </a>

                <div className="grid gap-8 md:grid-cols-3">
                    {rooms.map((room) => (
                        <div
                            key={room.id}
                            className="group bg-white shadow-lg rounded-md overflow-hidden hover:shadow-2xl transition"
                        >
                            <img
                                src={room.img}
                                alt={room.title}
                                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="p-4 text-left">
                                <h3 className="font-semibold text-gray-800 text-lg">{room.title}</h3>
                                <a
                                    href={room.link}
                                    className="text-purple-600 hover:text-yellow-600 text-sm inline-flex items-center mt-2"
                                >
                                    Check Details <span className="ml-1">→</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* hotel facilitoes */}
            <section className="bg-gray-50 py-16 px-6 md:px-20">
                <div className="max-w-7xl mx-auto text-center">
                    {/* Heading */}
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        Hotel <span className='text-purple-500'> Facilities </span>& Amenities
                    </h2>
                    <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
                        Experience luxury and comfort with world-class facilities designed for your relaxation and convenience.
                    </p>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {facilities.map((facility, index) => (
                            <div
                                key={index}
                                className="bg-white  shadow-md rounded-xl p-6 hover:shadow-xl transition duration-300 flex flex-col items-center text-center"
                            >
                                <h1 className='md:text-4xl sm:text-3xl text-2xl text-purple-600'>{facility.icon}</h1>

                                <h3 className="mt-4 text-lg font-semibold text-gray-800">{facility.title}</h3>
                                <p className="text-gray-600 text-sm mt-2">{facility.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* hotel facilitoes */}

            {/* Availability Form */}
            <section className="bg-white py-10 md:px-20">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-xl md:text-2xl font-semibold text-gray-800 tracking-wider uppercase mb-8">
                        Check Availability
                    </h2>

                    <form className="grid grid-cols-1 md:grid-cols-6 gap-4 bg-white shadow-md p-6 rounded-lg">
                        {/* Check In */}
                        <div className="flex flex-col text-left">
                            <label className="text-sm text-gray-600 mb-1">Check In</label>
                            <input type="date" className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                        </div>
                        {/* Nights */}
                        <div className="flex flex-col text-left">
                            <label className="text-sm text-gray-600 mb-1">Nights</label>
                            <select className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-purple-500">
                                <option>1</option> <option>2</option> <option>3</option> <option>4</option> <option>5+</option>
                            </select>
                        </div>
                        {/* Check Out */}
                        <div className="flex flex-col text-left">
                            <label className="text-sm text-gray-600 mb-1">Check Out</label>
                            <input type="date" className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                        </div>
                        {/* Adults */}
                        <div className="flex flex-col text-left">
                            <label className="text-sm text-gray-600 mb-1">Adults</label>
                            <select className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-purple-500">

                                <option>1</option> <option>2</option> <option>3</option> <option>4+</option>
                            </select>
                        </div>
                        {/* Children */}
                        <div className="flex flex-col text-left">
                            <label className="text-sm text-gray-600 mb-1">Children</label>
                            <select className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-purple-500">
                                <option>0</option> <option>1</option> <option>2</option> <option>3+</option> </select> </div>
                        {/* Button */}
                        <div className="flex items-end"> 
                            <button type="submit" className="w-full bg-purple-500 text-white py-2 px-4 rounded-md font-semibold hover:bg-purple-600 transition" > Check Availability </button>
                        </div>
                    </form>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="bg-purple-200 py-12">
                <div className="container mx-auto px-6 lg:px-20">
                    <h2 className="text-2xl font-semibold text-center text-gray-800 mb-8">
                        Our Hotel <span className='text-purple-500'>Gallery</span> 
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {images.map((src, index) => (
                            <div
                                key={index}
                                className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer"
                            >
                                <img
                                    src={src}
                                    alt={`Hotel Gallery ${index + 1}`}
                                    className="w-full h-48 object-cover transform group-hover:scale-110 transition duration-500"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition duration-500">
                                    <p className="text-purple-500 font-semibold">View Image</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* testemonial slider */}
            <TestemonialSlider />

            {/* Booking Form */}
            <section className="bg-gray-50 py-12">
                <div className="container mx-auto px-6 lg:px-20">
                    <h2 className="md:text-3xl text-2xl font-semibold text-center mb-8 text-gray-800">
                        Book Your <span className='text-purple-500'>Stay</span> 
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-8 rounded-lg shadow-lg">
                            {/* Check In */}
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-700 mb-2">Check In</label>
                                <input type="date" className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none" />
                            </div>
                            {/* Check Out */}
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-700 mb-2">Check Out</label>
                                <input type="date" className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none" />
                            </div>
                            {/* Adults */}
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-700 mb-2">Adults</label>
                                <select className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none">
                                    {[1, 2, 3, 4, 5].map((num) => (<option key={num} value={num}> {num} </option>))}
                                </select>
                            </div>
                            {/* Children */}
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-700 mb-2">Children</label>
                                <select className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none">
                                    {[0, 1, 2, 3, 4].map((num) => (<option key={num} value={num}> {num} </option>))}
                                </select>
                            </div>
                            {/* Rooms */}
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-700 mb-2">Rooms</label>
                                <select className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none">
                                    {[1, 2, 3, 4, 5].map((num) => (<option key={num} value={num}> {num} </option>))}
                                </select>
                            </div>
                            {/* Submit Button */}
                            <div className="flex items-end">
                                <button type="submit" className="w-full bg-purple-600 text-white py-3 rounded-md font-semibold hover:bg-purple-700 transition" >
                                    Book Now
                                </button>
                            </div>
                        </form>

                        <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col justify-center">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">
                                Hotel Details
                            </h3>
                            <p className="text-gray-600 mb-3">
                                <span className="font-medium text-gray-800 flex gap-2 place-items-center"><FaLocationPin/> Address:</span> 123
                                Luxury Street, Downtown City, India
                            </p>
                            <p className="text-gray-600 mb-3">
                                <span className="font-medium text-gray-800 flex gap-2 place-items-center"> <FaPhoneAlt/> Phone:</span> +91 98765
                                43210
                            </p>
                            <p className="text-gray-600 mb-3">
                                <span className="font-medium text-gray-800 flex gap-2 place-items-center"><FaEnvelope/> Email:</span>{" "}
                                booking@hotelmaster.com
                            </p>
                            <p className="text-gray-600 mb-3">
                                <span className="font-medium text-gray-800 flex gap-2 place-items-center"><FaClock/> Check-in:</span> 2:00
                                PM &nbsp; | &nbsp;{" "}
                                <span className="font-medium text-gray-800">Check-out:</span> 11:00 AM
                            </p>
                            <p className="text-gray-600">
                                Enjoy a luxury stay with world-class service and facilities. We ensure
                                your comfort and convenience 24/7.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
