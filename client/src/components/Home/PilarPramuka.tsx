import { Icon } from '@iconify/react';
import Link from 'next/link';

const pillars = [
    {
        icon: "solar:shield-star-bold-duotone",
        color: "text-primary bg-primary/10 border-primary/20",
        accent: "bg-primary",
        title: "Kepemimpinan",
        description:
            "Membentuk jiwa pemimpin yang berintegritas, mampu mengambil keputusan dengan bijak, dan menginspirasi orang lain untuk berbuat kebaikan bagi bangsa.",
        href: "/tentang",
        cta: "Pelajari Selengkapnya",
    },
    {
        icon: "solar:compass-bold-duotone",
        color: "text-secondary bg-secondary/10 border-secondary/20",
        accent: "bg-secondary",
        title: "Keterampilan Hidup",
        description:
            "Mengembangkan life skills nyata melalui latihan lapangan, teknik kepramukaan, dan pengalaman langsung yang mempersiapkan anggota menghadapi tantangan dunia nyata.",
        href: "/documentation/tekpram",
        cta: "Lihat Panduan",
    },
    {
        icon: "solar:heart-pulse-bold-duotone",
        color: "text-warning bg-warning/10 border-warning/20",
        accent: "bg-warning",
        title: "Pengabdian Masyarakat",
        description:
            "Mewujudkan Darma Pramuka melalui aksi bakti sosial, kegiatan lingkungan, dan program pemberdayaan masyarakat yang memberikan dampak nyata bagi sesama.",
        href: "/kegiatan/proker",
        cta: "Lihat Program",
    },
];

const PilarPramuka = () => {
    return (
        <section className="lg:py-28 py-16 bg-gray-50 dark:bg-dark relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-primary/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-secondary/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl pointer-events-none" />

            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4 relative z-10">
                {/* Header */}
                <div className="text-center mb-16" data-aos="fade-up">
                    <span className="inline-block text-primary font-semibold text-sm tracking-[0.2em] uppercase mb-3 bg-primary/10 dark:bg-primary/20 px-4 py-1.5 rounded-full">
                        Mengapa Bergabung?
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-black text-midnight_text dark:text-white mt-4 mb-5 leading-tight">
                        Tiga Pilar Utama{" "}
                        <span className="text-primary">Gerakan Pramuka</span>
                    </h2>
                    <p className="text-muted dark:text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
                        Pramuka bukan sekadar organisasi — ini adalah tempat tumbuh, belajar, dan berkarya untuk negeri.
                    </p>
                </div>

                {/* Pillars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {pillars.map((pillar, index) => (
                        <div
                            key={index}
                            className="group relative bg-white dark:bg-dark_accent rounded-2xl p-8 shadow-sm dark:shadow-none hover:shadow-2xl dark:hover:shadow-primary/5 transition-all duration-500 border border-border dark:border-dark_border hover:-translate-y-2 overflow-hidden"
                            data-aos="fade-up"
                            data-aos-delay={`${index * 150}`}
                        >
                            {/* Top accent line */}
                            <div className={`absolute top-0 left-0 right-0 h-1 ${pillar.accent} rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />

                            {/* Icon */}
                            <div className={`w-16 h-16 rounded-2xl ${pillar.color} border flex items-center justify-center mb-6`}>
                                <Icon icon={pillar.icon} className="text-3xl" />
                            </div>

                            {/* Number watermark */}
                            <span className="absolute top-4 right-6 text-8xl font-black text-gray-100 dark:text-white/[0.04] leading-none select-none">
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            {/* Content */}
                            <h3 className="text-2xl font-bold text-midnight_text dark:text-white mb-4">
                                {pillar.title}
                            </h3>
                            <p className="text-muted dark:text-white/60 leading-relaxed mb-8">
                                {pillar.description}
                            </p>

                            {/* CTA */}
                            <Link
                                href={pillar.href}
                                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-4 transition-all duration-300"
                            >
                                {pillar.cta}
                                <Icon icon="solar:arrow-right-linear" className="text-base" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PilarPramuka;
