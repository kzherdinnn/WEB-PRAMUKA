"use client";
import { Icon } from "@iconify/react";

const StrukturOrganisasi = () => {
    const ambalanStructure = [
        {
            role: "Pradana",
            name: "Zaki Herdinnn",
            description: "Pemimpin utama Ambalan, bertanggung jawab atas seluruh unit.",
            icon: "solar:crown-minimalistic-bold-duotone"
        },
        {
            role: "Kerani",
            name: "Nur Fadilah",
            description: "Sekretaris Ambalan, mengelola administrasi dan surat-menyurat.",
            icon: "solar:pen-new-square-bold-duotone"
        },
        {
            role: "Hartaka",
            name: "Rizky Ramadhan",
            description: "Bendahara Ambalan, mengelola keuangan dan pendaan kegiatan.",
            icon: "solar:wallet-money-bold-duotone"
        },
        {
            role: "Pemangku Adat",
            name: "Ahmad Sulaiman",
            description: "Penjaga tradisi dan kode etik ambalan.",
            icon: "solar:shield-check-bold-duotone"
        }
    ];

    const sections = [
        "Seksi Kegiatan",
        "Seksi Humas",
        "Seksi Perlengkapan",
        "Seksi Kedisiplinan"
    ];

    return (
        <section className="lg:py-24 py-16 bg-white dark:bg-dark">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">
                <div className="text-center mb-16" data-aos="fade-up">
                    <h2 className="text-4xl font-bold text-midnight_text dark:text-white mb-6">Struktur Organisasi (Ambalan)</h2>
                    <p className="text-muted dark:text-white/60 text-lg max-w-2xl mx-auto">
                        Kepengurusan Ambalan Penegak yang berdedikasi tinggi untuk menggerakkan roda organisasi.
                    </p>
                </div>

                <div className="flex flex-col items-center">
                    {/* Top Layer - Pradana */}
                    <div className="mb-12 relative" data-aos="zoom-in">
                        <div className="group relative bg-primary p-6 rounded-2xl text-white w-64 text-center shadow-xl cursor-help transition-all hover:scale-105">
                            <Icon icon={ambalanStructure[0].icon} className="text-4xl mx-auto mb-3" />
                            <h3 className="font-bold text-xl">{ambalanStructure[0].role}</h3>
                            <p className="text-white/80">{ambalanStructure[0].name}</p>
                            
                            {/* Hover Tooltip */}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 p-4 bg-white dark:bg-dark_accent text-midnight_text dark:text-white rounded-lg shadow-2xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all z-10 text-sm border border-border">
                                {ambalanStructure[0].description}
                            </div>
                        </div>
                        {/* Connecting Line Down */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 h-12 w-0.5 bg-gray-300 dark:bg-gray-700"></div>
                    </div>

                    {/* Middle Layer - Row of 3 */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-4xl relative">
                        {/* Horizontal Connection Line */}
                        <div className="hidden md:block absolute top-0 left-1/6 right-1/6 h-0.5 bg-gray-300 dark:bg-gray-700 -translate-y-6"></div>
                        
                        {ambalanStructure.slice(1).map((item, index) => (
                            <div key={index} className="flex flex-col items-center relative" data-aos="fade-up" data-aos-delay={index * 100}>
                                {/* Vertical connection from horizontal line */}
                                <div className="hidden md:block absolute bottom-full left-1/2 -translate-x-1/2 h-6 w-0.5 bg-gray-300 dark:bg-gray-700"></div>
                                
                                <div className="group relative bg-white dark:bg-darkmode border border-border dark:border-dark_border p-6 rounded-2xl text-center shadow-lg w-full cursor-help hover:border-secondary transition-all">
                                    <Icon icon={item.icon} className="text-3xl text-secondary mx-auto mb-3" />
                                    <h3 className="font-bold text-lg dark:text-white">{item.role}</h3>
                                    <p className="text-muted dark:text-white/60">{item.name}</p>
                                    
                                    {/* Hover Tooltip */}
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 p-4 bg-primary text-white rounded-lg shadow-2xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all z-10 text-xs">
                                        {item.description}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Low Layer - Sections */}
                    <div className="mt-20 w-full" data-aos="fade-up">
                        <div className="flex flex-wrap justify-center gap-4">
                            {sections.map((section, index) => (
                                <div key={index} className="px-6 py-3 bg-grey dark:bg-darkmode rounded-full border border-border dark:border-dark_border text-sm font-medium text-midnight_text dark:text-white/80 hover:bg-secondary hover:text-white transition-colors cursor-default">
                                    {section}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StrukturOrganisasi;
