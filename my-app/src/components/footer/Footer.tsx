import React, { useState } from 'react';
import Logo from '../~global/Logo/Logo.tsx';
import panah from '../../assets/images/arrow-icon.png';
import linkedin from '../../assets/images/linkedin.png';
import instagram from '../../assets/images/instagram.png';
import twitter from '../../assets/images/twitter.png';
import facebook from '../../assets/images/facebook.png';

const Footer: React.FC = () => {
    const [openMenu, setOpenMenu] = useState<string | null>(null);

    const toggleMenu = (menu: string) => {
        setOpenMenu(openMenu === menu ? null : menu);
    };

    return (
        <footer className="bg-white border-t text-gray-700 px-6 md:px-20 pt-10 pb-6">
            <div className="max-w-7xl mx-auto">
                {/* Desktop View */}
                <div className="hidden md:grid grid-cols-4 gap-10">
                    <div className="col-span-1">
                        <Logo />
                        <p className="mt-4 font-semibold text-lg leading-relaxed">
                            Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id
                        </p>
                        <p className="mt-4 text-sm text-gray-600">
                            Jl. Usman Effandi No. 50 Lowokwaru, Malang <br />
                            +62-877-7123-1234
                        </p>
                    </div>

                    <div>
                        <h5 className="font-bold mb-4">Kategori</h5>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li>Pemasaran Digital</li>
                            <li>Desain Grafis</li>
                            <li>Pengembangan Diri</li>
                            <li>Manajemen Bisnis</li>
                        </ul>
                    </div>

                    <div>
                        <h5 className="font-bold mb-4">Perusahaan</h5>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li>Tentang Kami</li>
                            <li>FAQ</li>
                            <li>Kebijakan Privasi</li>
                            <li>Ketentuan Layanan</li>
                            <li>Bantuan</li>
                        </ul>
                    </div>

                    <div>
                        <h5 className="font-bold mb-4">Komunitas</h5>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li>Tips Sukses</li>
                            <li>Blog</li>
                        </ul>
                    </div>
                </div>

                {/* Mobile View (Accordion) */}
                <div className="md:hidden space-y-4">
                    <Logo />
                    <p className="font-semibold text-md mb-6">Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id</p>

                    {['kategori', 'perusahaan', 'komunitas'].map((menu) => (
                        <div key={menu} className="border-b pb-2">
                            <button
                                onClick={() => toggleMenu(menu)}
                                className="w-full flex justify-between items-center py-2 capitalize font-bold"
                            >
                                {menu}
                                <img
                                    src={panah}
                                    alt="toggle"
                                    className={`transition-transform ${openMenu === menu ? 'rotate-180' : ''}`}
                                />
                            </button>
                            {openMenu === menu && (
                                <ul className="pl-4 py-2 space-y-2 text-sm text-gray-500">
                                    {menu === 'kategori' && <><li>Pemasaran Digital</li><li>Desain Grafis</li><li>Pengembangan Diri</li>
                                        <li>Manajemen Bisnis</li></>}
                                    {menu === 'perusahaan' && <> <li>Tentang Kami</li>
                                        <li>FAQ</li>
                                        <li>Kebijakan Privasi</li>
                                        <li>Ketentuan Layanan</li>
                                        <li>Bantuan</li></>}
                                    {menu === 'komunitas' && <><li>Tips Sukses</li><li>Blog</li></>}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>

                <hr className="my-8 border-gray-200" />

                <div className="flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-sm text-gray-400">©2023 Gerobak Sayur All Rights Reserved.</p>
                    <div className="flex gap-4">
                        {[linkedin, facebook, twitter, instagram].map((icon, idx) => (
                            <div key={idx} className="w-9 h-9 border rounded-full flex items-center justify-center hover:bg-gray-50 cursor-pointer">
                                <img src={icon} alt="social" className="w-5 h-5" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;