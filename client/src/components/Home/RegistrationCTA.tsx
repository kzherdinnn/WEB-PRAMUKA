import Link from 'next/link';

const RegistrationCTA = () => {
    return (
        <section className="lg:py-24 py-16 bg-linear-to-r from-primary to-secondary text-white text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32 blur-3xl opacity-20"></div>
            
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4 relative z-1" data-aos="zoom-in">
                <h4 className="text-white/80 font-semibold text-lg mb-4 uppercase tracking-widest leading-none">Ayo Bergabung Sekarang!</h4>
                <h2 className="text-5xl font-black mb-10 max-w-4xl mx-auto leading-tight italic drop-shadow-md">"Jadilah Bagian dari Generasi Berkarakter dan Mandiri Melalui Gerakan Pramuka"</h2>
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <Link 
                        href="/daftar" 
                        className="bg-white text-primary px-12 py-5 rounded-full font-black text-lg hover:scale-110 hover:shadow-2xl hover:bg-gray-100 transition-all duration-300"
                    >
                        DAFTAR SEKARANG
                    </Link>
                    <Link 
                        href="/kontak" 
                        className="text-white border-2 border-white px-12 py-5 rounded-full font-black text-lg hover:bg-white hover:text-primary transition-all duration-300"
                    >
                        HUBUNGI KAMI
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default RegistrationCTA;
