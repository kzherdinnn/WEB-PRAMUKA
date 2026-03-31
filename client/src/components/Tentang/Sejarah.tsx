import React from "react";
import Image from "next/image";

const Sejarah = () => {
  return (
    <section className="lg:py-24 py-16 dark:bg-dark">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-12 items-center">
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/causes/cause-1.jpg"
                alt="Sejarah Pramuka"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white dark:bg-dark p-6 rounded-3xl shadow-xl border border-border dark:border-dark_border hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary text-3xl font-bold">
                  25
                </div>
                <div>
                  <h4 className="text-xl font-bold text-midnight_text dark:text-white mb-0">Tahun</h4>
                  <p className="text-sm text-muted dark:text-white/60 mb-0">Mengabdi pada Negeri</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-3 block">
              Sejarah Singkat
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-midnight_text dark:text-white mb-6 leading-tight">
              Kiprah Pramuka Penegak Ambalan Kami
            </h2>
            <p className="text-muted dark:text-white/70 text-lg mb-6 leading-relaxed">
              Gugus Depan kami berdiri sejak tahun 1999 dan telah meluluskan ribuan Pramuka Penegak yang berdedikasi.
              Kami berakar pada nilai-nilai perjuangan, kemandirian, dan kepedulian terhadap sesama dan lingkungan.
            </p>
            <div className="border-l-4 border-primary pl-6 py-2 mb-8 bg-primary/5 dark:bg-primary/10 rounded-r-lg">
              <p className="text-midnight_text dark:text-white font-medium italic text-lg m-0">
                &ldquo;Satyaku Kudarmakan, Darmaku Kubaktikan. Ikhlas Bakti Bina Bangsa Ber Budi Bawa Laksana.&rdquo;
              </p>
            </div>
            <ul className="space-y-4">
              {[
                "Memiliki lebih dari 500 anggota aktif setiap tahunnya.",
                "Sering menjuarai Lomba Tingkat Cabang maupun Daerah.",
                "Aktif dalam kegiatan Pramuka Peduli Lingkungan & Bencana."
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-muted dark:text-white/70">
                  <span className="text-primary text-xl">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sejarah;
