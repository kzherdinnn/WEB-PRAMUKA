"use client";
import { Icon } from "@iconify/react";

const TEKPRAM_DATA = [
  {
    kategori: "Tali Temali & Pionering",
    icon: "solar:ruler-pen-bold",
    materi: [
      { nama: "Simpul Dasar", isi: "Simpul mati, hidup, pangkal, jangkar, tiang, kembar, dan anyam." },
      { nama: "Ikatan", isi: "Ikatan palang, silang, canggah, dan kaki tiga untuk menyambung tongkat." },
      { nama: "Pionering Aplikatif", isi: "Membuat menara pandang, jembatan, rak piring, dan tiang bendera." },
    ]
  },
  {
    kategori: "Navigasi & Pemetaan",
    icon: "solar:map-bold",
    materi: [
      { nama: "Penggunaan Kompas", isi: "Menentukan arah mata angin, azimut, dan back azimut." },
      { nama: "Peta Pita & Peta Perjalanan", isi: "Mencatat rute perjalanan dengan simbol-simbol topografi standar." },
      { nama: "Membaca Peta Topografi", isi: "Memahami garis kontur, skala, dan koordinat." },
    ]
  },
  {
    kategori: "Komunikasi (Sandi & Isyarat)",
    icon: "solar:smartphone-bold",
    materi: [
      { nama: "Morse", isi: "Mengirim isyarat dengan peluit, bendera, atau cahaya." },
      { nama: "Semaphore", isi: "Komunikasi visual menggunakan dua bendera." },
      { nama: "Sandi Pramuka", isi: "Sandi kotak, sandi angka, sandi rumput, dan kriptografi dasar lainnya." },
    ]
  },
  {
    kategori: "Keterampilan Bertahan Hidup (Survival)",
    icon: "solar:fire-bold",
    materi: [
      { nama: "Bivak", isi: "Membangun tempat berlindung darurat di alam bebas menggunakan ponco atau bahan alam." },
      { nama: "Api Unggun & Memasak", isi: "Membuat perapian yang aman dan memasak makanan di alam liar (Botani & Zoologi praktis)." },
      { nama: "PPGD/P3K", isi: "Pertolongan pertama gawat darurat, penanganan luka, pembidaian, dan evakuasi korban." },
    ]
  }
];

export default function TekpramContent() {
  return (
    <section className="lg:py-24 py-14 dark:bg-dark">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Keterampilan Alam Terbuka
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-midnight_text dark:text-white mb-4">
            Teknik Kepramukaan (Tekpram)
          </h2>
          <p className="text-muted dark:text-white/60 max-w-2xl mx-auto text-base leading-relaxed">
            Kumpulan keterampilan teknis yang wajib dikuasai oleh setiap anggota Pramuka Penegak untuk membekali 
            diri dalam petualangan di alam bebas dan kehidupan sehari-hari.
          </p>
        </div>

        {/* Materi Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {TEKPRAM_DATA.map((k, i) => (
            <div key={i} className="bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border p-6 shadow-sm hover:shadow-md transition-shadow" data-aos="fade-up" data-aos-delay={`${i * 100}`}>
              <div className="flex items-center gap-4 mb-6 pb-4 border-b border-border dark:border-dark_border">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon icon={k.icon} className="text-primary text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-midnight_text dark:text-white">{k.kategori}</h3>
              </div>
              
              <div className="space-y-4">
                {k.materi.map((m, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <Icon icon="solar:check-circle-bold" className="text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-sm text-midnight_text dark:text-white">{m.nama}</h4>
                      <p className="text-xs text-muted dark:text-white/60 mt-1 leading-relaxed">{m.isi}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-12 bg-primary/5 border border-primary/20 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <Icon icon="solar:info-circle-bold" className="text-primary text-4xl flex-shrink-0" />
            <div>
              <h4 className="font-bold text-midnight_text dark:text-white mb-1">Praktik Lapangan</h4>
              <p className="text-sm text-muted dark:text-white/60">
                Penerapan materi Tekpram secara langsung akan diujikan pada kegiatan perkemahan maupun latihan rutin. 
                Latih terus keterampilanmu bersama regu atau sangga.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
