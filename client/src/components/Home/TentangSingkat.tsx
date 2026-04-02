import Image from 'next/image';
import Link from 'next/link';

const TentangSingkat = () => {
    return (
        <section className="lg:py-28 py-16 bg-white dark:bg-dark">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">
                <div className="grid grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-6 col-span-12" data-aos="fade-right">
                        <div className="relative">
                            <Image 
                                src="/images/event/event-1.jpg" 
                                alt="Pramuka Penegak" 
                                width={600} 
                                height={400} 
                                className="rounded-lg shadow-xl"
                            />
                            <div className="absolute -bottom-6 -right-6 bg-primary p-6 rounded-lg text-white hidden md:block">
                                <p className="text-2xl font-bold italic">"Satyaku Kudarmakan, Darmaku Kubaktikan"</p>
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-6 col-span-12" data-aos="fade-left">
                        <h4 className="text-primary font-semibold text-lg mb-2">Tentang Kami</h4>
                        <h2 className="text-4xl font-bold mb-6 text-midnight_text dark:text-white">Pramuka Penegak: Membentuk Karakter Masa Depan</h2>
                        <p className="text-muted dark:text-white/60 text-lg mb-6 leading-relaxed">
                            Pramuka Penegak adalah golongan anggota muda Gerakan Pramuka yang berusia 16 sampai dengan 20 tahun. Pada usia ini, para anggota dibekali dengan berbagai keterampilan kepemimpinan dan kemandirian yang sangat dibutuhkan dalam kehidupan bermasyarakat.
                        </p>
                        <p className="text-muted dark:text-white/60 text-lg mb-8 leading-relaxed">
                            Melalui berbagai kegiatan yang menantang dan edukatif, kami berkomitmen untuk mencetak generasi muda yang memiliki jiwa patriotisme, integritas tinggi, serta kepedulian sosial yang kuat untuk membangun bangsa Indonesia yang lebih baik.
                        </p>
                        <Link 
                            href="/tentang" 
                            className="inline-flex items-center text-white bg-primary px-8 py-4 rounded-md font-semibold hover:bg-secondary transition-all"
                        >
                            Baca Selengkapnya
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TentangSingkat;
