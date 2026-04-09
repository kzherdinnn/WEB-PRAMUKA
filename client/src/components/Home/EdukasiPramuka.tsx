'use client';
import { Icon } from '@iconify/react';
import { useState } from 'react';

const edukasiData = [
    {
        id: 1,
        title: "Dasa Darma",
        icon: "solar:leaf-line-duotone",
        color: "primary",
        frontDesc: "10 Sikap yang menjadi pedoman hidup setiap anggota Pramuka.",
        backContent: (
            <ul className="text-sm space-y-1 text-left list-decimal list-inside text-white/90">
                <li>Takwa kepada Tuhan YME</li>
                <li>Cinta alam & kasih sayang sesama</li>
                <li>Patriot yang sopan & kesatria</li>
                <li>Patuh & suka bermusyawarah</li>
                <li className="font-semibold text-white mt-2 cursor-pointer">Lihat semua 10 Darma...</li>
            </ul>
        )
    },
    {
        id: 2,
        title: "Sandi Morse",
        icon: "solar:transmission-circle-bold-duotone",
        color: "secondary",
        frontDesc: "Metode komunikasi menggunakan ketukan pendek dan panjang.",
        backContent: (
            <div className="flex flex-col items-center justify-center h-full">
                <div className="text-2xl font-black tracking-widest text-white mb-2">
                    .- / -... / -.-.
                </div>
                <p className="text-sm text-white/80">
                    A = .- <br />
                    B = -... <br />
                    C = -.-.
                </p>
                <div className="mt-3 text-xs font-bold px-3 py-1 bg-white/20 rounded-lg backdrop-blur-sm cursor-pointer hover:bg-white/30">
                    Pelajari Sandi Lainnya
                </div>
            </div>
        )
    },
    {
        id: 3,
        title: "Tali Temali",
        icon: "solar:adhesive-plaster-bold-duotone",
        color: "warning",
        frontDesc: "Seni menyambung tali (Simpul) untuk berbagai keperluan darurat.",
        backContent: (
            <div className="text-sm text-white/90 space-y-2">
                <div className="flex items-center gap-2 bg-white/10 p-2 rounded-lg">
                    <Icon icon="solar:link-bold" /> <span>Simpul Mati</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 p-2 rounded-lg">
                    <Icon icon="solar:link-circle-bold" /> <span>Simpul Pangkal</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 p-2 rounded-lg">
                    <Icon icon="solar:link-broken-bold" /> <span>Simpul Jangkar</span>
                </div>
            </div>
        )
    },
    {
        id: 4,
        title: "Semafor",
        icon: "solar:flag-bold-duotone",
        color: "danger", // We'll map this to red/rose
        frontDesc: "Komunikasi visual jarak jauh menggunakan pasang bendera.",
        backContent: (
            <div className="text-center">
                <Icon icon="solar:flag-bold-duotone" className="text-5xl mx-auto mb-2 opacity-80" />
                <p className="text-sm text-white/90">
                    Sistem penyampaian berita menggunakan bendera yang diayunkan dalam posisi tertentu.
                </p>
                <button className="mt-3 text-sm font-semibold text-white underline decoration-white/50 underline-offset-2">
                    Coba Simulator
                </button>
            </div>
        )
    }
];

const colorMap = {
    primary: "bg-primary text-primary border-primary",
    secondary: "bg-secondary text-secondary border-secondary",
    warning: "bg-warning text-warning border-warning",
    danger: "bg-rose-500 text-rose-500 border-rose-500", // example for danger color mapping
};

const EdukasiPramuka = () => {
    return (
        <section className="py-20 bg-gray-50 dark:bg-dark_accent relative overflow-hidden" id="edukasi">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">

                {/* Header */}
                <div className="text-center mb-16" data-aos="fade-up">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm uppercase tracking-widest mb-4">
                        Pojok Edukasi
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-black text-midnight_text dark:text-white mb-4">
                        Kenali <span className="text-secondary">Pramuka</span> Lebih Dekat
                    </h2>
                    <p className="text-muted dark:text-white/60 max-w-2xl mx-auto text-lg hover:text-midnight_text transition-colors duration-300">
                        Arahkan kursor / sentuh kartu di bawah ini untuk melihat fakta menarik tentang kepramukaan!
                    </p>
                </div>

                {/* Flip Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-0">
                    {edukasiData.map((item, index) => {
                        // Color mapping for styling
                        const isPrimary = item.color === 'primary';
                        const isSecondary = item.color === 'secondary';
                        const isWarning = item.color === 'warning';
                        const backBgClass = isPrimary ? 'bg-primary' : isSecondary ? 'bg-secondary' : isWarning ? 'bg-warning' : 'bg-rose-500';

                        return (
                            <div
                                key={item.id}
                                className="group h-[280px] w-full"
                                style={{ perspective: '1000px' }}
                                data-aos="zoom-in"
                                data-aos-delay={`${index * 100}`}
                            >
                                <div
                                    className="relative w-full h-full transition-transform duration-700 shadow-lg dark:shadow-none rounded-2xl"
                                    style={{ transformStyle: 'preserve-3d' }}
                                >
                                    {/* --- FRONT SIDE --- */}
                                    <div
                                        className="absolute inset-0 w-full h-full bg-white dark:bg-dark border border-gray-100 dark:border-dark_border rounded-2xl p-6 flex flex-col items-center justify-center text-center backface-hidden"
                                        style={{ backfaceVisibility: 'hidden' }}
                                    >
                                        <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 bg-opacity-10 dark:bg-opacity-20 ${colorMap[item.color as keyof typeof colorMap].split(' ')[0]}/10`}>
                                            <Icon
                                                icon={item.icon}
                                                className={`text-4xl ${colorMap[item.color as keyof typeof colorMap].split(' ')[1]}`}
                                            />
                                        </div>
                                        <h3 className="text-xl font-bold text-midnight_text dark:text-white mb-3">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-muted dark:text-white/60">
                                            {item.frontDesc}
                                        </p>

                                        <div className="absolute bottom-4 animate-bounce">
                                            <Icon icon="solar:refresh-circle-line-duotone" className="text-gray-400 text-xl" />
                                        </div>
                                    </div>

                                    {/* --- BACK SIDE --- */}
                                    <div
                                        className={`absolute inset-0 w-full h-full ${backBgClass} rounded-2xl p-6 flex flex-col items-center justify-center text-center backface-hidden`}
                                        style={{
                                            backfaceVisibility: 'hidden',
                                            transform: 'rotateY(180deg)',
                                            boxShadow: 'inset 0 0 40px rgba(0,0,0,0.1)'
                                        }}
                                    >
                                        <div className="w-full h-full flex flex-col justify-center">
                                            {item.backContent}
                                        </div>
                                    </div>
                                </div>
                                {/* CSS for rotating the card on hover */}
                                <style jsx>{`
                                    .group:hover > div {
                                        transform: rotateY(180deg);
                                    }
                                `}</style>
                            </div>
                        )
                    })}
                </div>

            </div>
        </section>
    );
};

export default EdukasiPramuka;
