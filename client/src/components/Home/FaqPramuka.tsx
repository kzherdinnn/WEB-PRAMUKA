'use client';
import { useState } from 'react';
import { Icon } from '@iconify/react';

const faqs = [
    {
        id: 1,
        question: "Bagaimana cara mendaftar menjadi anggota?",
        answer: "Pendaftaran dapat dilakukan secara online melalui website ini dengan menekan tombol 'Daftar Sekarang' di halaman utama, atau Anda bisa datang langsung ke ruang sekretariat Pramuka di sekolah/instansi kami pada jam kerja."
    },
    {
        id: 2,
        question: "Apakah ada biaya pendaftaran?",
        answer: "Pendaftaran dasar tidak dipungut biaya. Namun, untuk keperluan seragam, atribut, dan iuran kegiatan operasional (seperti kemah atau acara khusus), akan dibahas bersama di awal pertemuan wali/orang tua."
    },
    {
        id: 3,
        question: "Berapa kali kegiatan latihan rutin diadakan?",
        answer: "Latihan rutin biasanya diadakan satu kali dalam seminggu, yaitu pada hari Jumat sore, pukul 15.00 - 17.00. Waktu ini bisa menyesuaikan berdasarkan tingkatan (Siaga, Penggalang, Penegak)."
    },
    {
        id: 4,
        question: "Apakah wajib mengikuti acara perkemahan?",
        answer: "Acara perkemahan (Persami/Perjusami) merupakan bagian dari metode kepramukaan untuk melatih kemandirian dan kerjasama tim. Kami sangat merekomendasikan seluruh anggota untuk ikut, kecuali jika ada alasan kesehatan atau mendesak."
    },
    {
        id: 5,
        question: "Siapa saja yang bisa ikut bergabung dalam Gudep ini?",
        answer: "Gugus Depan ini terbuka untuk siswa-siswi yang sudah terdaftar di instansi pendidikan kami. Untuk golongan umur, kami menerima dari usia Penggalang (11-15 tahun) hingga Penegak (16-20 tahun)."
    }
];

const FaqPramuka = () => {
    const [openId, setOpenId] = useState<number | null>(1);

    const toggleFaq = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section className="py-20 lg:py-28 bg-gray-50 dark:bg-dark_accent relative" id="faq">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

                    {/* Left side text */}
                    <div className="lg:w-1/3" data-aos="fade-right">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm uppercase tracking-widest mb-4">
                            Tanya Jawab
                        </span>
                        <h2 className="text-4xl lg:text-5xl font-black text-midnight_text dark:text-white mt-2 mb-6 leading-tight">
                            Pertanyaan <br />
                            <span className="text-primary">Sering Muncul</span>
                        </h2>
                        <p className="text-muted dark:text-white/60 text-lg mb-8">
                            Masih ragu atau punya pertanyaan seputar pendaftaran dan kegiatan kepramukaan? Berikut adalah jawaban dari beberapa pertanyaan yang paling sering ditanyakan.
                        </p>

                        <div className="bg-white dark:bg-dark rounded-2xl p-6 border border-gray-100 dark:border-dark_border shadow-sm">
                            <h4 className="font-bold text-midnight_text dark:text-white mb-2">Masih bingung?</h4>
                            <p className="text-sm text-muted dark:text-white/60 mb-4">
                                Jangan ragu untuk menghubungi pembina atau admin kami.
                            </p>
                            <a href="#kontak" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
                                Hubungi Sekarang
                                <Icon icon="solar:round-alt-arrow-right-bold" />
                            </a>
                        </div>
                    </div>

                    {/* Right side Accordion */}
                    <div className="lg:w-2/3" data-aos="fade-left">
                        <div className="space-y-4">
                            {faqs.map((faq, index) => {
                                const isOpen = openId === faq.id;
                                return (
                                    <div
                                        key={faq.id}
                                        className={`rounded-2xl transition-all duration-300 overflow-hidden ${isOpen
                                                ? 'bg-white dark:bg-dark shadow-md border border-primary/20'
                                                : 'bg-white/50 dark:bg-dark/50 border border-gray-200 dark:border-dark_border hover:border-primary/30'
                                            }`}
                                    >
                                        <button
                                            onClick={() => toggleFaq(faq.id)}
                                            className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                                        >
                                            <span className={`font-semibold text-lg pr-4 ${isOpen ? 'text-primary' : 'text-midnight_text dark:text-white'}`}>
                                                {faq.question}
                                            </span>
                                            <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-dark_border text-gray-500 dark:text-gray-400'}`}>
                                                <Icon
                                                    icon="solar:alt-arrow-down-bold"
                                                    className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                                                />
                                            </div>
                                        </button>

                                        <div
                                            className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 pb-5' : 'max-h-0 opacity-0'
                                                }`}
                                        >
                                            <p className="text-muted dark:text-white/70 leading-relaxed border-t border-gray-100 dark:border-dark_border pt-4">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default FaqPramuka;
