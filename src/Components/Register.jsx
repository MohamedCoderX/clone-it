import React from "react";
import coderImage from "../assets/register.jpeg";

const Register= () => {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">

            <div className="w-full flex justify-center mt-8 mb-2">
                <h1 className="text-4xl font-semibold text-blue-500 text-center">
                    Register Your Course
                </h1>
            </div>


            <div className="flex flex-col md:flex-row items-center justify-center flex-1">

                <div className="bg-white rounded-lg shadow-lg p-8 w-full md:w-2/3 lg:w-1/2">
                    <h2 className="text-2xl font-semibold text-black mb-6">Fill the Form</h2>
                    <form className="space-y-4">

                        <div className="space-y-4 md:flex md:space-x-4 md:space-y-0">
                            <div className="w-full md:w-1/2">
                                <label className="block font-medium mb-2">First Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter Your First Name"
                                    className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                                />
                            </div>
                            <div className="w-full md:w-1/2">
                                <label className="block font-medium mb-2">Second Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter Your Second Name"
                                    className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                                />
                            </div>
                        </div>


                        <div className="space-y-4 md:flex md:space-x-4 md:space-y-0">
                            <div className="w-full md:w-1/2">
                                <label className="block font-medium mb-2">E-Mail</label>
                                <input
                                    type="email"
                                    placeholder="Enter Your E-mail"
                                    className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                                />
                            </div>
                            <div className="w-full md:w-1/2">
                                <label className="block font-medium mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="Enter Your Phone Number"
                                    className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block font-medium mb-2">Choose Your Course</label>
                            <select className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300">
                                <option className="text-gray-400">Full Stack Development</option>
                                <option className="text-gray-400">Frontend Development</option>
                                <option className="text-gray-400">Backend Development</option>
                            </select>
                        </div>

                        <div>
                            <label className="block font-medium mb-2">Choose Your Category</label>
                            <select className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300">
                                <option className="text-gray-400">Beginner</option>
                                <option className="text-gray-400">Intermediate</option>
                                <option className="text-gray-400">Advanced</option>
                            </select>
                        </div>

                        <button className="w-full bg-blue-600 text-white rounded-xl py-3 mt-6 hover:bg-blue-700 transition">
                            Send Message
                        </button>
                    </form>
                </div>


                <div className="hidden md:flex items-center justify-center md:w-1/3 lg:w-1/4 ml-8">
                    <img
                        src={coderImage}
                        alt="Person working at desk"
                        className="w-80 h-auto object-contain rounded-lg shadow-md"
                    />
                </div>
            </div>
        </div>
    );
};

export default Register;