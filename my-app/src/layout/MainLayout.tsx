import React, { useState } from 'react';
import Footer from '../components/footer/Footer';
import Logo from '../components/~global/Logo/Logo';
import { Link } from 'react-router-dom';
import profile from '../assets/images/profil-desktop.png';
import hamburgerIcon from '../assets/images/hamburger-icon.png';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {

    const [isOpen, setIsOpen] = useState(false);

    const [isProfileOpen, setIsProfileOpen] = useState(false);

    return (
        <div className="min-h-screen flex flex-col font-poppins">

            <header className="bg-white shadow-md relative z-50 h-[74px] px-6 md:px-20 flex justify-between items-center">
                <Logo />


                <div className="hidden md:flex items-center space-x-8">
                    <button className="text-gray-700 font-medium hover:text-orange-500 transition">
                        Kategori
                    </button>


                    <div className="relative">

                        <img
                            src={profile}
                            alt="Profile"
                            className="w-10 h-10 rounded-full border cursor-pointer hover:ring-2 hover:ring-orange-200 transition"
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                        />


                        {isProfileOpen && (
                            <div className="absolute right-0 mt-3 w-40 bg-white border border-gray-100 rounded-lg shadow-xl py-2 z-50">
                                <Link to="/login" className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium transition">
                                    Login
                                </Link>
                                <Link to="/register" className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium transition">
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>
                </div>


                <button
                    className="md:hidden flex flex-col gap-1.5 p-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <img
                        src={hamburgerIcon}
                        alt="Menu"

                        className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-90 opacity-50' : 'rotate-0'}`}
                    />
                </button>
            </header>


            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 shadow-md absolute w-full z-40 top-[74px] left-0">
                    <ul className="flex flex-col px-6 py-4 space-y-4">
                        <li>
                            <Link to="/login" className="block text-gray-700 font-medium hover:text-orange-500">
                                Login
                            </Link>
                        </li>
                        <li>
                            <Link to="/register" className="block text-gray-700 font-medium hover:text-orange-500">
                                Register
                            </Link>
                        </li>
                    </ul>
                </div>
            )}


            <main className="flex-grow bg-[#FFFCF5]">
                {children}
            </main>

            <Footer />
        </div>
    );
};

export default MainLayout;