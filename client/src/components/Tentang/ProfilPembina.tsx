import Image from "next/image";
import { Icon } from "@iconify/react";

const ProfilPembina = () => {
    const pembinas = [
        {
            name: "Ir. H. Suyadi, M.Pd.",
            title: "Pembina Gugus Depan (Gudep)",
            role: "Majelis Pembimbing",
            image: "/images/event/event-1.jpg" // Placeholder
        },
        {
            name: "Hj. Siti Aminah, S.Pd.",
            title: "Pembina Penegak Putri",
            role: "Pembina Satuan",
            image: "/images/event/event-2.jpg" // Placeholder
        },
        {
            name: "Drs. Ahmad Junaidi, M.Si.",
            title: "Pembina Penegak Putra",
            role: "Pembina Satuan",
            image: "/images/event/event-3.jpg" // Placeholder
        }
    ];

    return (
        <section className="lg:py-24 py-16 bg-grey dark:bg-dark">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">
                <div className="text-center mb-16" data-aos="fade-up">
                    <h2 className="text-4xl font-bold text-midnight_text dark:text-white mb-6">Profil Pembina</h2>
                    <p className="text-muted dark:text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
                        Dibimbing oleh para pembina yang berpengalaman untuk mengarahkan potensi anggota Pramuka ke arah yang lebih baik.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pembinas.map((item, index) => (
                        <div key={index} className="flex flex-col items-center bg-white dark:bg-darkmode p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-border dark:border-dark_border group" data-aos="fade-up" data-aos-delay={index * 150}>
                            <div className="relative w-48 h-48 rounded-full overflow-hidden mb-8 border-4 border-primary p-2 group-hover:border-secondary transition-colors">
                                <Image 
                                    src={item.image} 
                                    alt={item.name} 
                                    fill 
                                    className="object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500 scale-[1.01]"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-midnight_text dark:text-white mb-2 text-center">{item.name}</h3>
                            <p className="text-primary font-semibold text-sm mb-4 uppercase tracking-widest">{item.title}</p>
                            <span className="px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold rounded-full">{item.role}</span>
                            
                            <div className="flex gap-4 mt-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Icon icon="solar:letter-bold-duotone" className="text-2xl hover:text-secondary cursor-pointer dark:text-white" />
                                <Icon icon="solar:phone-bold-duotone" className="text-2xl hover:text-secondary cursor-pointer dark:text-white" />
                                <Icon icon="solar:share-bold-duotone" className="text-2xl hover:text-secondary cursor-pointer dark:text-white" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProfilPembina;
