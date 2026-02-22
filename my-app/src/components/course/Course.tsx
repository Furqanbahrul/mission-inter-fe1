import React from 'react';
import MainLayout from '../../layout/MainLayout';

// Import Assets (Pastikan path ini sesuai dengan folder kamu)
import herobg from '../../assets/images/hero-bg.jpg';
import banner from '../../assets/images/banner-bg.jpg';
import ratingImg from '../../assets/images/star.png';

import bgvideo1 from '../../assets/images/bg-video.jpg';
import bgvideo2 from '../../assets/images/bg-video2.jpg';
import bgvideo3 from '../../assets/images/bg-video3.jpg';
import bgvideo4 from '../../assets/images/bg-video4.jpg';
import bgvideo5 from '../../assets/images/bg-video5.jpg';
import bgvideo6 from '../../assets/images/bg-video6.jpg';
import bgvideo7 from '../../assets/images/bg-video7.jpg';
import bgvideo8 from '../../assets/images/bg-video8.jpg';
import bgvideo9 from '../../assets/images/bg-video9.jpg';

import avatar1 from '../../assets/images/Avatar.png';
import avatar2 from '../../assets/images/Avatar2.png';
import avatar3 from '../../assets/images/Avatar3.png';
import avatar4 from '../../assets/images/Avatar4.png';
import avatar5 from '../../assets/images/Avatar5.png';
import avatar6 from '../../assets/images/Avatar6.png';
import avatar7 from '../../assets/images/Avatar7.png';
import avatar8 from '../../assets/images/Avatar8.png';

// 1. Tambahkan 'desc' ke dalam antarmuka TypeScript
interface ContentItem {
    id: number;
    img: string;
    profile: string;
    title: string;
    author: string;
    role: string;
    price: string;
    desc: string; // Properti baru untuk deskripsi
}

const Course: React.FC = () => {
    // 2. Tambahkan properti 'desc' pada masing-masing data
    const contents: ContentItem[] = [
        { id: 1, img: bgvideo1, profile: avatar1, title: "Big 4 Auditor Financial Analyst", author: "Jenna Ortega", role: "Senior Accountant", price: "Rp 300K", desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan..." },
        { id: 2, img: bgvideo2, profile: avatar2, title: "Big 4 Auditor Financial Analyst", author: "Jenna Ortega", role: "Senior Accountant", price: "Rp 300K", desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan..." },
        { id: 3, img: bgvideo3, profile: avatar3, title: "Big 4 Auditor Financial Analyst", author: "Jenna Ortega", role: "Senior Accountant", price: "Rp 300K", desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan..." },
        { id: 4, img: bgvideo4, profile: avatar4, title: "Big 4 Auditor Financial Analyst", author: "Jenna Ortega", role: "Senior Accountant", price: "Rp 300K", desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan..." },
        { id: 5, img: bgvideo5, profile: avatar5, title: "Big 4 Auditor Financial Analyst", author: "Jenna Ortega", role: "Senior Accountant", price: "Rp 300K", desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan..." },
        { id: 6, img: bgvideo6, profile: avatar6, title: "Big 4 Auditor Financial Analyst", author: "Jenna Ortega", role: "Senior Accountant", price: "Rp 300K", desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan..." },
        { id: 7, img: bgvideo7, profile: avatar7, title: "Big 4 Auditor Financial Analyst", author: "Jenna Ortega", role: "Senior Accountant", price: "Rp 300K", desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan..." },
        { id: 8, img: bgvideo8, profile: avatar8, title: "Big 4 Auditor Financial Analyst", author: "Jenna Ortega", role: "Senior Accountant", price: "Rp 300K", desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan..." },
        { id: 9, img: bgvideo9, profile: avatar1, title: "Big 4 Auditor Financial Analyst", author: "Jenna Ortega", role: "Senior Accountant", price: "Rp 300K", desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan..." },
    ];

    return (
        <MainLayout>
            <section className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center text-white text-center px-6 overflow-hidden">
                <img
                    src={herobg}
                    alt="hero"
                    className="absolute inset-0 w-full h-full object-cover brightness-[0.3]"
                />
                <div className="relative z-10 max-w-4xl">
                    <h1 className="text-2xl md:text-5xl font-bold leading-tight mb-4">
                        Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!
                    </h1>
                    <p className="text-sm md:text-lg text-gray-200 mb-8 font-light">
                        Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi.Tidak hanya itu, Anda juga dapat berpartisipasi dalam latihan interaktif yang akan meningkatkan pemahaman Anda.
                    </p>
                    <button className="bg-[#3ECF8E] hover:bg-[#36b67c] text-white px-8 py-3 rounded-md font-bold transition">
                        Temukan Video Sesuai Kebutuhan
                    </button>
                </div>
            </section>


            <section className="py-12 px-6 md:px-20 max-w-7xl mx-auto">
                <div className="mb-10">
                    <h2 className="text-2xl font-bold text-gray-900">Koleksi Video Pembelajaran Unggulan</h2>
                    <p className="text-gray-500">Jelajahi dunia pengetahuan melalui pilihan kami!</p>
                </div>


                <div className="flex gap-6 border-b mb-8 overflow-x-auto whitespace-nowrap">
                    <button className="border-b-2 border-red-500 text-red-500 pb-2 font-medium">Semua Kelas</button>
                    <button className="text-gray-500 pb-2 hover:text-red-500 transition">Pemasaran</button>
                    <button className="text-gray-500 pb-2 hover:text-red-500 transition">Desain</button>
                    <button className="text-gray-500 pb-2 hover:text-red-500 transition">Pengembangan Diri</button>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {contents.map((content) => (
                        <div key={content.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-lg transition cursor-pointer flex flex-col">


                            <div className="flex md:hidden gap-4 mb-3">
                                <img src={content.img} alt="course" className="w-[100px] h-[100px] object-cover rounded-lg flex-shrink-0" />
                                <div className="flex flex-col justify-center">
                                    <h3 className="font-bold text-[15px] text-gray-900 leading-tight mb-2 line-clamp-2">
                                        {content.title}
                                    </h3>
                                    <div className="flex items-center gap-2">
                                        <img src={content.profile} alt="author" className="w-8 h-8 rounded-full bg-blue-100 object-cover" />
                                        <div className="flex flex-col">
                                            <span className="text-xs font-semibold text-gray-800">{content.author}</span>
                                            <span className="text-[10px] text-gray-500">{content.role}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>


                            <div className="hidden md:flex flex-col">
                                <img src={content.img} alt="course" className="w-full h-44 object-cover rounded-lg mb-4" />
                                <h3 className="font-bold text-lg text-gray-900 leading-snug mb-2">{content.title}</h3>

                                <p className="text-[13px] text-gray-600 mb-4 leading-relaxed line-clamp-2 w-[250px]">
                                    {content.desc}
                                </p>

                                <div className="flex items-center gap-3 mb-4">
                                    <img src={content.profile} alt="author" className="w-9 h-9 rounded-full bg-blue-100 object-cover" />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-semibold text-gray-800">{content.author}</span>
                                        <span className="text-[12px] text-gray-500">
                                            {content.role} <span className="text-gray-400">di</span> <span className="font-medium text-gray-700">Gojek</span>
                                        </span>
                                    </div>
                                </div>
                            </div>


                            <div className="flex justify-between items-center mt-auto pt-2 md:pt-0">
                                <div className="flex items-center gap-1">
                                    <img src={ratingImg} alt="rating" className="h-3 md:h-4" />
                                    <span className="text-xs text-gray-500 underline font-medium ml-1">3.5 (86)</span>
                                </div>
                                <div className="text-[#3ECF8E] font-bold text-lg md:text-xl">{content.price}</div>
                            </div>

                        </div>
                    ))}
                </div>
            </section>


            <section className="px-6 md:px-20 pb-20">
                <div className="relative w-full max-w-7xl mx-auto rounded-2xl overflow-hidden py-16 px-8 text-center text-white">
                    <img
                        src={banner}
                        alt="background"
                        className="absolute inset-0 w-full h-full object-cover brightness-[0.2]"
                    />
                    <div className="relative z-10 flex flex-col items-center">
                        <p className="text-xs font-bold text-gray-400 tracking-[0.2em] mb-2">NEWSLETTER</p>
                        <h2 className="text-2xl md:text-4xl font-bold mb-4 max-w-lg">
                            Mau Belajar Lebih Banyak?
                        </h2>
                        <p className="text-sm md:text-base text-gray-300 max-w-md mb-8">
                            Daftarkan dirimu untuk mendapatkan informasi terbaru dan penawaran spesial dari program-program terbaik hariesok.id
                        </p>


                        <div className="flex w-full max-w-md bg-white rounded-lg overflow-hidden shadow-xl">
                            <input
                                type="email"
                                placeholder="Masukkan Emailmu"
                                className="flex-1 px-4 py-3 text-gray-900 outline-none text-sm"
                            />
                            <button className="bg-[#FFD54F] text-gray-900 px-6 py-3 font-bold text-sm hover:bg-[#ffca28] transition">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
};

export default Course;