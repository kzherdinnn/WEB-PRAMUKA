import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

const LatestNews = () => {
    const news = [
        {
            title: "Pramuka Penegak Merayakan Hari Jadi Gudep",
            date: "15 April 2024",
            image: "/images/event/event-2.jpg",
            category: "Perayaan"
        },
        {
            title: "Latihan Gabungan Pramuka Penegak Se-Kecamatan",
            date: "20 April 2024",
            image: "/images/event/event-3.jpg",
            category: "Latihan"
        },
        {
            title: "Penggalangan Dana untuk Korban Bencana Alam",
            date: "25 April 2024",
            image: "/images/event/event-4.jpg",
            category: "Bakhti Sosial"
        }
    ];

    return (
        <section className="lg:py-28 py-16 bg-gray-50 dark:bg-dark_accent">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">
                <div className="flex justify-between items-end mb-16" data-aos="fade-up">
                    <div className="lg:col-span-6">
                        <h4 className="text-primary font-semibold text-lg mb-2">Informasi Terbaru</h4>
                        <h2 className="text-4xl font-bold text-midnight_text dark:text-white">Berita & Artikel</h2>
                    </div>
                    <Link 
                        href="/berita" 
                        className="hidden md:flex items-center text-primary font-semibold hover:text-secondary transition-all gap-2 underline decoration-primary decoration-2 underline-offset-4"
                    >
                        Lihat Semua Berita 
                        <Icon icon="solar:arrow-right-linear" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {news.map((item, index) => (
                        <div key={index} className="group overflow-hidden rounded-2xl bg-white dark:bg-dark_accent shadow-sm dark:shadow-none hover:shadow-xl transition-all duration-300 border border-border dark:border-dark_border" data-aos="fade-up" data-aos-delay={`${index * 200}`}>
                            <div className="relative h-64 overflow-hidden">
                                <Image 
                                    src={item.image} 
                                    alt={item.title} 
                                    fill 
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase shadow-md">
                                    {item.category}
                                </div>
                            </div>
                            <div className="p-8">
                                <div className="flex items-center gap-2 text-muted dark:text-white/60 text-sm mb-4">
                                    <Icon icon="solar:calendar-date-bold-duotone" className="text-primary" />
                                    {item.date}
                                </div>
                                <h3 className="text-xl font-bold text-midnight_text dark:text-white mb-6 group-hover:text-primary transition-colors cursor-pointer leading-tight">
                                    {item.title}
                                </h3>
                                <Link 
                                    href={`/berita/${index}`} 
                                    className="flex items-center gap-2 text-primary font-semibold text-sm hover:translate-x-2 transition-transform"
                                >
                                    Selengkapnya 
                                    <Icon icon="solar:arrow-right-linear" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LatestNews;
