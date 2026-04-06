"use client";
import { useState } from "react";
import { Icon } from "@iconify/react";

const MarsHymne = () => {
    const [showMars, setShowMars] = useState(false);
    const [showHymne, setShowHymne] = useState(false);

    const marsLyrics = `Kami Pramuka Indonesia
Manusia Pancasila
Satyaku kudarmakan
Darmaku kubaktikan
Agar jaya Indonesia
Indonesia tanah airku
Kami jadi pandumu`;

    const hymneLyrics = `Syukur kepada-Mu Tuhan
Yang telah memberikan
Pramuka yang setia
Kepada nusa bangsa
Dengan Dasa Darma-Mu
Kami mengabdi selalu
Demi Indonesia jaya
Selamanya`;

    return (
        <section className="lg:py-24 py-16 bg-white dark:bg-dark">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">
                <div className="text-center mb-16" data-aos="fade-up">
                    <h2 className="text-4xl font-bold text-midnight_text dark:text-white mb-6">Lirik Mars & Hymne Pramuka</h2>
                    <p className="text-muted dark:text-white/60 text-lg max-w-2xl mx-auto">
                        Dipersembahkan sebagai penyemangat perjuangan dan pengabdian setiap anggota Pramuka Indonesia.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Mars Pramuka */}
                    <article className="p-10 bg-grey dark:bg-darkmode rounded-3xl shadow-xl transition-all hover:shadow-2xl border-b-8 border-primary" data-aos="fade-right">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-3xl font-bold text-midnight_text dark:text-white flex items-center gap-4 italic italic-bold">
                                <Icon icon="solar:music-note-2-bold" className="inline text-primary mr-2" />Mars Pramuka
                            </h3>
                            <button 
                                onClick={() => setShowMars(!showMars)}
                                className="bg-primary text-white p-3 rounded-full hover:bg-secondary transition-colors"
                            >
                                <Icon icon={showMars ? "solar:eye-closed-bold-duotone" : "solar:eye-bold-duotone"} className="text-2xl" />
                            </button>
                        </div>
                        
                        <div className={`overflow-hidden transition-all duration-700 ${showMars ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}`}>
                            <pre className="text-lg text-midnight_text dark:text-white font-serif leading-loose text-center whitespace-pre-wrap italic">
                                {marsLyrics}
                            </pre>
                        </div>
                        {!showMars && (
                            <p className="text-center text-muted dark:text-white/40 italic cursor-pointer font-medium" onClick={() => setShowMars(true)}>
                                Klik ikon mata untuk melihat lirik...
                            </p>
                        )}
                    </article>

                    {/* Hymne Pramuka */}
                    <article className="p-10 bg-grey dark:bg-darkmode rounded-3xl shadow-xl transition-all hover:shadow-2xl border-b-8 border-secondary" data-aos="fade-left">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-3xl font-bold text-midnight_text dark:text-white flex items-center gap-4 italic">
                                <Icon icon="solar:music-note-3-bold" className="inline text-primary mr-2" />Hymne Pramuka
                            </h3>
                            <button 
                                onClick={() => setShowHymne(!showHymne)}
                                className="bg-secondary text-white p-3 rounded-full hover:bg-primary transition-colors"
                            >
                                <Icon icon={showHymne ? "solar:eye-closed-bold-duotone" : "solar:eye-bold-duotone"} className="text-2xl" />
                            </button>
                        </div>
                        
                        <div className={`overflow-hidden transition-all duration-700 ${showHymne ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}`}>
                            <pre className="text-lg text-midnight_text dark:text-white font-serif leading-loose text-center whitespace-pre-wrap italic">
                                {hymneLyrics}
                            </pre>
                        </div>
                        {!showHymne && (
                            <p className="text-center text-muted dark:text-white/40 italic cursor-pointer font-medium" onClick={() => setShowHymne(true)}>
                                Klik ikon mata untuk melihat lirik...
                            </p>
                        )}
                    </article>
                </div>
            </div>
        </section>
    );
};

export default MarsHymne;
