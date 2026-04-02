import React from "react";
import Image from "next/image";

const Sejarah = () => {
  const events = [
    { year: "1999", title: "Gugus Depan Didirikan", description: "Peresmian Gudep oleh Kwartir Cabang setempat dengan semangat awal pembentukan karakter." },
    { year: "2005", title: "Juara Umum Lomba Tingkat", description: "Meraih predikat Juara Umum dalam ajang Lomba Tingkat Cabang pertama kalinya." },
    { year: "2012", title: "Rebranding Ambalan", description: "Pembaruan nama dan logo Ambalan yang lebih modern dan merepresentasikan visi masa depan." },
    { year: "2020", title: "Pramuka Digital", description: "Inisiasi program kerja berbasis teknologi dan media sosial untuk menyasar generasi Z." },
    { year: "2024", title: "Situs Resmi Diluncurkan", description: "Peluncuran website resmi sebagai pusat informasi dan administrasi anggota secara online." }
  ];

  return (
    <section className="lg:py-24 py-16 bg-white dark:bg-dark overflow-hidden">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">
        <div className="text-center mb-20" data-aos="fade-up">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-3 block">
            Jejak Langkah
          </span>
          <h2 className="text-4xl font-bold text-midnight_text dark:text-white mb-6">
            Timeline Sejarah & Pencapaian
          </h2>
          <p className="text-muted dark:text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Perjalanan panjang kami dalam membentuk karakter generasi muda yang tangguh, mandiri, dan berjiwa patriotik.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line for timeline */}
          <div className="absolute left-1/2 -translate-x-1/2 w-1 bg-primary/20 h-full hidden md:block"></div>
          
          <div className="space-y-16">
            {events.map((event, index) => (
              <div key={index} className={`relative flex items-center justify-between w-full font-sans ${index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"}`} data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}>
                {/* Timeline Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-primary border-4 border-white dark:border-dark rounded-full z-10 hidden md:flex items-center justify-center text-white text-xs font-bold shadow-lg">
                  {index + 1}
                </div>

                <div className="w-full md:w-[45%] bg-grey dark:bg-darkmode p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all border-l-4 border-primary dark:border-secondary">
                  <span className="text-2xl font-black text-primary mb-2 block">{event.year}</span>
                  <h3 className="text-xl font-bold text-midnight_text dark:text-white mb-4">{event.title}</h3>
                  <p className="text-muted dark:text-white/70 leading-relaxed text-sm">
                    {event.description}
                  </p>
                </div>
                
                {/* Spacer (for desktop side-by-side) */}
                <div className="hidden md:block w-[45%]"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sejarah;
