import { Icon } from '@iconify/react';

const VisiMisi = () => {
    const missions = [
        "Membangun kepribadian anggota yang berakhlak mulia dan bertaqwa kepada Tuhan Yang Maha Esa.",
        "Membekali anggota dengan keterampilan mandiri (life skills) yang bermanfaat bagi masa depan.",
        "Menumbuhkan semangat patriotisme, bela negara, serta kepedulian terhadap lingkungan dan masyarakat.",
        "Menjadikan setiap anggota Gerakan Pramuka sebagai warga negara yang tangguh, terampil, dan berkarakter kuat.",
        "Menjunjung tinggi nilai-nilai Satya dan Darma Pramuka dalam setiap sendi kehidupan."
    ];

    return (
        <section className="lg:py-28 py-16 bg-gray-50 dark:bg-dark_accent">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4 text-center">
                <div className="max-w-4xl mx-auto mb-16" data-aos="fade-up">
                    <h4 className="text-secondary font-semibold text-lg mb-2 uppercase tracking-wide">Visi & Misi</h4>
                    <h2 className="text-4xl font-bold mb-6 text-midnight_text dark:text-white underline decoration-primary decoration-4 underline-offset-8">Visi Utama</h2>
                    <p className="text-2xl font-medium text-midnight_text dark:text-white leading-relaxed italic">
                        "Terwujudnya anggota Gerakan Pramuka yang mandiri, inovatif, berkarakter luhur, dan siap memajukan bangsa Indonesia di era globalisasi."
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-4 flex flex-col items-center p-8 bg-white dark:bg-dark rounded-xl shadow-lg border-t-4 border-primary h-full" data-aos="fade-right">
                        <Icon icon="solar:star-fall-2-bold-duotone" className="text-6xl text-primary mb-6" />
                        <h3 className="text-2xl font-bold mb-4 text-midnight_text dark:text-white">Fokus Utama</h3>
                        <p className="text-muted dark:text-white/60 mb-6">Mencetak karakter pemimpin masa depan yang berlandaskan moral dan kemandirian tinggi.</p>
                        <div className="text-4xl font-black text-gray-100 dark:text-gray-800 absolute top-4 right-4 opacity-10">01</div>
                    </div>
                    
                    <div className="lg:col-span-8 bg-white dark:bg-dark p-8 rounded-xl shadow-lg border-t-4 border-secondary h-full text-left" data-aos="fade-left">
                        <h3 className="text-2xl font-bold mb-8 text-midnight_text dark:text-white flex items-center gap-3">
                            <Icon icon="solar:clipboard-list-bold-duotone" className="text-secondary text-3xl" />
                            Misi Strategis
                        </h3>
                        <ul className="space-y-6">
                            {missions.map((mission, index) => (
                                <li key={index} className="flex gap-4 items-start">
                                    <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold">
                                        {index + 1}
                                    </div>
                                    <p className="text-muted dark:text-white/60 text-lg">{mission}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VisiMisi;
