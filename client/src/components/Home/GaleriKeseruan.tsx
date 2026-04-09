'use client';
import { Icon } from '@iconify/react';
import Image from 'next/image';

const galleryItems = [
    {
        id: 1,
        title: "Perkemahan Bakti 2023",
        category: "Kegiatan Lapangan",
        image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&auto=format&fit=crop&q=60",
        size: "large", // main highlight
        isVideo: true,
    },
    {
        id: 2,
        title: "Upacara Peringatan Hari Pramuka",
        category: "Upacara",
        image: "https://images.unsplash.com/photo-1542614471-001ccf2b449c?w=800&auto=format&fit=crop&q=60",
        size: "normal",
        isVideo: false,
    },
    {
        id: 3,
        title: "Pelatihan Pertolongan Pertama",
        category: "Keterampilan",
        image: "https://images.unsplash.com/photo-1504280390234-a16e0cbac2e4?w=800&auto=format&fit=crop&q=60",
        size: "normal",
        isVideo: false,
    },
    {
        id: 4,
        title: "Api Unggun Gembira",
        category: "Malam Keakraban",
        image: "https://images.unsplash.com/photo-1517409088656-7ed95d0fb15e?w=800&auto=format&fit=crop&q=60",
        size: "normal",
        isVideo: false,
    },
    {
        id: 5,
        title: "Lomba Tingkat III",
        category: "Kompetisi",
        image: "https://images.unsplash.com/photo-1515281239448-2c28d420f0a8?w=800&auto=format&fit=crop&q=60",
        size: "tall",
        isVideo: false,
    }
];

const GaleriKeseruan = () => {
    return (
        <section className="py-20 lg:py-28 bg-white dark:bg-dark relative" id="galeri">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-2xl" data-aos="fade-right">
                        <span className="inline-block text-primary font-semibold text-sm tracking-[0.2em] uppercase mb-3 bg-primary/10 dark:bg-primary/20 px-4 py-1.5 rounded-full">
                            Momen Keseruan
                        </span>
                        <h2 className="text-4xl lg:text-5xl font-black text-midnight_text dark:text-white mt-4 leading-tight">
                            Galeri <span className="text-primary">Kegiatan</span> Kami
                        </h2>
                        <p className="text-muted dark:text-white/60 mt-4 text-lg">
                            Pramuka itu tentang kebersamaan, belajar di alam terbuka, dan pengembangan diri. Jelajahi momen terbaik kami di lapangan.
                        </p>
                    </div>
                    <div data-aos="fade-left">
                        <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-dark_accent border border-gray-200 dark:border-dark_border text-midnight_text dark:text-white font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-dark_border transition-colors">
                            Lihat Semua Galeri
                            <Icon icon="solar:arrow-right-linear" />
                        </button>
                    </div>
                </div>

                {/* Grid Gallery */}
                <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] md:auto-rows-[260px] gap-4 lg:gap-6">
                    {/* Item 1 - Large / Video Highlight */}
                    <div
                        className="group relative overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 shadow-md cursor-pointer"
                        data-aos="fade-up"
                        data-aos-delay="0"
                    >
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10" />
                        {/* Mock Image using standard img tag structure to avoid next/image domain config issues */}
                        <img
                            src={galleryItems[0].image}
                            alt={galleryItems[0].title}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />

                        {/* Play Button Highlight */}
                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
                            <div className="w-20 h-20 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform duration-500 shadow-xl">
                                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-primary/50 shadow-lg">
                                    <Icon icon="solar:play-bold" className="text-white text-3xl ml-1" />
                                </div>
                            </div>
                            <span className="mt-4 font-bold text-white tracking-widest text-sm uppercase drop-shadow-md">Video Highlight</span>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-8 z-30 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold rounded-lg mb-3">
                                {galleryItems[0].category}
                            </span>
                            <h3 className="text-white text-2xl lg:text-3xl font-bold leading-tight drop-shadow-lg">
                                {galleryItems[0].title}
                            </h3>
                        </div>
                    </div>

                    {/* Small Item 1 */}
                    <div
                        className="group relative overflow-hidden rounded-3xl shadow-md cursor-pointer"
                        data-aos="fade-up"
                        data-aos-delay="100"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                        <img
                            src={galleryItems[1].image}
                            alt={galleryItems[1].title}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
                            <span className="text-primary font-bold text-xs mb-1 block">{galleryItems[1].category}</span>
                            <h3 className="text-white font-semibold text-lg leading-tight">{galleryItems[1].title}</h3>
                        </div>
                    </div>

                    {/* Small Item 2 */}
                    <div
                        className="group relative overflow-hidden rounded-3xl shadow-md cursor-pointer"
                        data-aos="fade-up"
                        data-aos-delay="200"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                        <img
                            src={galleryItems[2].image}
                            alt={galleryItems[2].title}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
                            <span className="text-secondary font-bold text-xs mb-1 block">{galleryItems[2].category}</span>
                            <h3 className="text-white font-semibold text-lg leading-tight">{galleryItems[2].title}</h3>
                        </div>
                    </div>

                    {/* Middle Item */}
                    <div
                        className="group relative overflow-hidden rounded-3xl shadow-md cursor-pointer"
                        data-aos="fade-up"
                        data-aos-delay="300"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                        <img
                            src={galleryItems[4].image}
                            alt={galleryItems[4].title}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                            <span className="text-warning font-bold text-xs mb-2 block">{galleryItems[4].category}</span>
                            <h3 className="text-white font-bold text-xl leading-tight">{galleryItems[4].title}</h3>
                        </div>
                    </div>

                    {/* Small Item 3 */}
                    <div
                        className="group relative overflow-hidden rounded-3xl shadow-md cursor-pointer"
                        data-aos="fade-up"
                        data-aos-delay="400"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                        <img
                            src={galleryItems[3].image}
                            alt={galleryItems[3].title}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
                            <span className="text-primary font-bold text-xs mb-1 block">{galleryItems[3].category}</span>
                            <h3 className="text-white font-semibold text-lg leading-tight">{galleryItems[3].title}</h3>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GaleriKeseruan;
