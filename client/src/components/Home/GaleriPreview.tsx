import Image from 'next/image';
import { Icon } from '@iconify/react';

const GaleriPreview = () => {
    const images = [
        "/images/event/event-1.jpg",
        "/images/event/event-2.jpg",
        "/images/event/event-3.jpg",
        "/images/event/event-4.jpg",
        "/images/event/event-5.jpg",
        "/images/event/event-6.jpg"
    ];

    return (
        <section className="lg:py-28 py-16 bg-white dark:bg-dark">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">
                <div className="text-center mb-16" data-aos="fade-up">
                    <h4 className="text-secondary font-semibold text-lg mb-2 uppercase tracking-wide">Momen Berharga</h4>
                    <h2 className="text-4xl font-bold text-midnight_text dark:text-white">Galeri Kegiatan</h2>
                    <p className="text-muted dark:text-white/60 text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
                        Dokumentasi berbagai kegiatan yang telah dilaksanakan oleh anggota Gerakan Pramuka kami dalam melatih kemandirian dan keterampilan.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {images.map((item, index) => (
                        <div key={index} className="relative aspect-square overflow-hidden rounded-2xl group cursor-pointer shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300" data-aos="zoom-in" data-aos-delay={`${index * 150}`}>
                            <Image 
                                src={item} 
                                alt={`Gallery image ${index + 1}`} 
                                fill 
                                className="object-cover group-hover:brightness-50 group-hover:scale-110 transition-all duration-500"
                            />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="bg-primary hover:bg-secondary w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-500">
                                    <Icon icon="solar:magnifer-zoom-in-bold-duotone" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GaleriPreview;
