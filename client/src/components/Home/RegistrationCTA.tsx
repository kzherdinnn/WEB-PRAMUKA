import Link from 'next/link';
import { Icon } from '@iconify/react';


const RegistrationCTA = () => {
    return (
        <section className="lg:py-32 py-20 bg-linear-to-r from-primary/90 to-secondary/90 text-white text-center relative overflow-hidden shadow-2xl bg-[url('/images/hero/banner-bg.jpg')] bg-cover bg-center bg-fixed bg-blend-multiply">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl opacity-50 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32 blur-3xl opacity-50 animate-pulse" style={{ animationDelay: '1s' }}></div>

            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4 relative z-10" data-aos="zoom-in" data-aos-duration="1200">
                <h4 className="text-white/90 font-bold text-lg mb-4 uppercase tracking-[0.3em] leading-none drop-shadow-md">LOREM IPSUM DOLOR</h4>
                <h2 className="text-4xl lg:text-5xl font-black mb-10 max-w-4xl mx-auto leading-tight drop-shadow-lg">
                    "Consectetur Adipiscing <span className="text-warning">Elit Sed Do</span> Eiusmod <span className="text-warning">Tempor</span> Incididunt Ut Labore"
                </h2>
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <Link
                        href="/daftar"
                        className="group flex items-center justify-center gap-2 bg-white text-primary px-10 py-4 rounded-full font-black text-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-all duration-300 active:scale-95 w-full sm:w-auto"
                    >
                        LOREM IPSUM
                        <Icon icon="solar:round-alt-arrow-right-bold" className="text-2xl group-hover:translate-x-1.5 transition-transform" />
                    </Link>
                    <Link
                        href="/kontak"
                        className="group flex items-center justify-center gap-2 text-white border-2 border-white/80 px-10 py-4 rounded-full font-black text-lg hover:bg-white hover:text-primary transition-all duration-300 active:scale-95 hover:border-white w-full sm:w-auto"
                    >
                        DOLOR SIT
                        <Icon icon="solar:phone-calling-rounded-bold-duotone" className="text-2xl group-hover:scale-110 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default RegistrationCTA;
