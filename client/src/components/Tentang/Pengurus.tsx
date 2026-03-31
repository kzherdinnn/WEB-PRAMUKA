import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";

const TEAM = [
  { role: "Ka. Mabigus", name: "Drs. H. Mulyono, M.Pd", img: "/images/testimonial/client-1.jpg" },
  { role: "Pembina Putra", name: "Ahmad Zainuri, S.Pd", img: "/images/testimonial/client-2.jpg" },
  { role: "Pembina Putri", name: "Rina Setyawati, S.Pd", img: "/images/testimonial/client-1.jpg" },
  { role: "Pradana Putra", name: "Bima Arya", img: "/images/testimonial/client-2.jpg" },
  { role: "Pradana Putri", name: "Sekar Ayu", img: "/images/testimonial/client-1.jpg" },
  { role: "Pemangku Adat", name: "Bagus Setiawan", img: "/images/testimonial/client-2.jpg" },
  { role: "Kerani (Sekretaris)", name: "Nabila Zahra", img: "/images/testimonial/client-1.jpg" },
  { role: "Hartaka (Bendahara)", name: "Andi Saputra", img: "/images/testimonial/client-2.jpg" },
];

const Pengurus = () => {
  return (
    <section className="lg:py-24 py-16 dark:bg-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">
        
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-3 block">
            Kepengurusan
          </span>
          <h2 className="text-4xl font-bold text-midnight_text dark:text-white mb-6">
            Dewan Ambalan & Pembina
          </h2>
          <p className="text-muted dark:text-white/60 text-lg">
            Mengenal lebih dekat tokoh-tokoh penggerak dan pembimbing kegiatan kepramukaan di Gugus Depan kami.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-8">
          {TEAM.map((member, i) => (
            <div key={i} className="group text-center">
              <div className="relative mb-6 inline-block">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-transparent group-hover:border-primary transition-all duration-300 shadow-xl mx-auto relative z-10">
                  <Image
                    src={member.img}
                    alt={member.name}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                {/* Social hover */}
                <div className="absolute inset-0 bg-primary/60 rounded-full flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 backdrop-blur-sm">
                  <Link href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary hover:bg-dark hover:text-white transition-colors">
                    <Icon icon="mdi:instagram" width="20" height="20" />
                  </Link>
                  <Link href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary hover:bg-dark hover:text-white transition-colors">
                    <Icon icon="mdi:linkedin" width="20" height="20" />
                  </Link>
                </div>
              </div>
              <h4 className="text-xl font-bold text-midnight_text dark:text-white mb-1">
                {member.name}
              </h4>
              <p className="text-primary font-medium">
                {member.role}
              </p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Pengurus;
