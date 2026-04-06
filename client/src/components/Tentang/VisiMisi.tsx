import React from "react";
import { Icon } from "@iconify/react";

const VisiMisi = () => {
  return (
    <section className="bg-grey dark:bg-darkmode lg:py-24 py-16">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">
        
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-3 block">
            Arah Perjuangan
          </span>
          <h2 className="text-4xl font-bold text-midnight_text dark:text-white mb-6">
            Visi & Misi Kami
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 grid-cols-1 gap-12">
          
          <div className="p-10 bg-white dark:bg-dark rounded-3xl shadow-xl border-t-8 border-primary transition-transform duration-300 hover:-translate-y-2">
            <h3 className="text-3xl font-bold text-midnight_text dark:text-white mb-6 flex items-center gap-4">
              <span className="bg-primary/10 text-primary w-14 h-14 flex items-center justify-center rounded-full">
                <Icon icon="solar:eye-bold" className="text-2xl" />
              </span>
              Visi
            </h3>
            <p className="text-muted dark:text-white/70 text-lg leading-relaxed font-medium italic">
              "Terwujudnya Pramuka Penegak Ambalan yang berwatak, berkarakter unggul, 
              mandiri, kreatif, dan inovatif dengan berlandaskan keimanan serta ketakwaan 
              kepada Tuhan Yang Maha Esa dan menjunjung tinggi nilai-nilai Dasa Darma."
            </p>
          </div>

          <div className="p-10 bg-white dark:bg-dark rounded-3xl shadow-xl border-t-8 border-secondary transition-transform duration-300 hover:-translate-y-2">
            <h3 className="text-3xl font-bold text-midnight_text dark:text-white mb-6 flex items-center gap-4">
              <span className="bg-secondary/10 text-secondary w-14 h-14 flex items-center justify-center rounded-full">
                <Icon icon="solar:target-bold" className="text-2xl" />
              </span>
              Misi
            </h3>
            <ul className="space-y-4">
              {[
                "Membina ketakwaan kepada Tuhan YME dan toleransi.",
                "Menyelenggarakan kegiatan kepramukaan yang menarik, menantang, edukatif.",
                "Melatih jiwa kepemimpinan, kemandirian, dan kewirausahaan.",
                "Meningkatkan kepedulian sosial melalui aksi bakti Pramuka Peduli.",
                "Menciptakan budaya disiplin dan cinta alam berpedoman pada Tri Satya."
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start text-muted dark:text-white/70 text-lg">
                  <span className="text-secondary font-bold mt-1 block w-5 text-center flex-shrink-0">
                    {i + 1}.
                  </span>
                  <span>{item}</span>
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
