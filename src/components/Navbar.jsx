import React from 'react';
import { FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
    const handleLogout = () => {
        // localStorage থেকে টোকেনটি রিমুভ করা হচ্ছে
        localStorage.removeItem("token");
        
        // ব্যবহারকারীকে লগইন পেজে রিডাইরেক্ট করা হচ্ছে
        window.location.href = "/login"; 
    };

    return (
        <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white p-4 shadow-lg z-50">
            <div className="container mx-auto flex justify-between items-center">
                {/* Logo Section */}
                <div className="flex items-center">
                    <span className="text-2xl font-bold text-indigo-400">JK</span>
                </div>

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition duration-300"
                >
                    <FaSignOutAlt />
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;