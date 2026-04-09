'use client';
import { Icon } from '@iconify/react';

const prestasiList = [
    {
        id: 1,
        title: "Juara Umum Lomba Tingkat IV",
        year: "2023",
        level: "Tingkat Provinsi",
        icon: "solar:cup-star-bold-duotone",
        color: "text-yellow-500",
        bg: "bg-yellow-500/10"
    },
    {
        id: 2,
        title: "Pramuka Garuda Berprestasi",
        year: "2022",
        level: "Tingkat Nasional",
        icon: "solar:medal-ribbon-star-bold-duotone",
        color: "text-primary",
        bg: "bg-primary/10"
    },
    {
        id: 3,
        title: "Gugus Depan Tergiat Ke-1",
        year: "2023",
        level: "Tingkat Cabang",
        icon: "solar:star-fall-bold-duotone",
        color: "text-warning",
        bg: "bg-warning/10"
    },
    {
        id: 4,
        title: "Pionering Terbaik Jambore",
        year: "2021",
        level: "Tembara Wilayah",
        icon: "solar:route-bold-duotone",
        color: "text-secondary",
        bg: "bg-secondary/10"
    }
];

const PrestasiHome = () => {
    return (
        <section className="py-20 lg:py-28 bg-white dark:bg-dark relative overflow-hidden" id="prestasi">

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-warning/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/3" />

            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4 relative z-10">

                {/* Header */}
                <div className="text-center mb-16" data-aos="zoom-y-out">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-warning/10 text-warning font-semibold text-sm uppercase tracking-wider mb-4">
                        <Icon icon="solar:star-circle-bold" className="text-lg" />
                        Jejak Prestasi
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-black text-midnight_text dark:text-white mb-4">
                        Kebanggaan <span className="text-warning">Gugus Depan</span>
                    </h2>
                    <p className="text-muted dark:text-white/60 max-w-2xl mx-auto text-lg">
                        Hasil dedikasi, latihan keras, serta semangat pantang menyerah yang membuahkan hasil membanggakan.
                    </p>
                </div>

                {/* Achievements Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {prestasiList.map((item, index) => (
                        <div
                            key={item.id}
                            className="bg-white dark:bg-dark_accent border border-gray-100 dark:border-dark_border rounded-3xl p-8 hover:shadow-xl dark:hover:shadow-warning/5 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden"
                            data-aos="fade-up"
                            data-aos-delay={`${index * 100}`}
                        >
                            {/* Watermark Icon */}
                            <Icon
                                icon={item.icon}
                                className={`absolute -right-6 -bottom-6 text-9xl opacity-5 ${item.color} group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500`}
                            />

                            <div className="relative z-10">
                                <div className={`w-16 h-16 rounded-2xl ${item.bg} flex items-center justify-center mb-6`}>
                                    <Icon icon={item.icon} className={`text-3xl ${item.color}`} />
                                </div>
                                <span className="inline-block px-3 py-1 bg-gray-100 dark:bg-dark_border text-midnight_text dark:text-white/70 text-xs font-bold rounded-lg mb-4">
                                    {item.year}
                                </span>
                                <h3 className="text-xl font-bold text-midnight_text dark:text-white mb-2 leading-tight">
                                    {item.title}
                                </h3>
                                <p className="text-sm font-semibold text-muted dark:text-white/50">
                                    {item.level}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default PrestasiHome;
