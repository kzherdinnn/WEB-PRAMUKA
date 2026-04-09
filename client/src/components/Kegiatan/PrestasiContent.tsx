"use client";
import { Icon } from "@iconify/react";
import { useState } from "react";

const PRESTASI_DATA = [
  {
    tahun: "2024",
    pencapaian: [
      { juara: "Juara 1", nama: "Lomba Pionering Tingkat Cabang", penyelenggara: "Kwarcab Kota", kategori: "Tekpram", icon: "solar:trophy-bold", gold: true },
      { juara: "Juara 2", nama: "Lomba LKBB Antar Sekolah", penyelenggara: "Dinas Pendidikan", kategori: "Baris-berbaris", icon: "solar:medal-ribbons-star-bold", gold: false },
      { juara: "Juara 1", nama: "Cerdas Tangkas Pramuka Penegak", penyelenggara: "Kwartir Ranting", kategori: "Pengetahuan", icon: "solar:trophy-bold", gold: true },
      { juara: "Terbaik II", nama: "Stand Pameran Pramuka Peduli", penyelenggara: "Kwarcab", kategori: "Bakti", icon: "solar:star-bold", gold: false },
      { juara: "Juara Umum", nama: "Lomba Tingkat IV Penggalang", penyelenggara: "Kwarda Provinsi", kategori: "Multi-cabang", icon: "solar:crown-bold", gold: true },
    ],
  },
  {
    tahun: "2023",
    pencapaian: [
      { juara: "Juara 1", nama: "Lomba Pionering Antar Ambalan", penyelenggara: "Kwarcab", kategori: "Tekpram", icon: "solar:trophy-bold", gold: true },
      { juara: "Juara 3", nama: "Lomba Sandi Morse & Semaphore", penyelenggara: "Pramuka Kota", kategori: "Komunikasi", icon: "solar:medal-ribbons-star-bold", gold: false },
      { juara: "Juara 2", nama: "Lomba Desain Tenda Kreatif", penyelenggara: "Perkemahan Nasional", kategori: "Kreativitas", icon: "solar:star-bold", gold: false },
    ],
  },
  {
    tahun: "2022",
    pencapaian: [
      { juara: "Juara 1", nama: "Lomba P3K & PPGD", penyelenggara: "PMI Kota Kerja Sama Pramuka", kategori: "Kesehatan", icon: "solar:trophy-bold", gold: true },
      { juara: "Juara Harapan I", nama: "Festival Seni Budaya Pramuka", penyelenggara: "Kwarda Provinsi", kategori: "Seni", icon: "solar:star-bold", gold: false },
    ],
  },
];

const STATS = [
  { label: "Total Prestasi", value: "10+", icon: "solar:trophy-bold", color: "text-yellow-500" },
  { label: "Juara Pertama", value: "6", icon: "solar:crown-bold", color: "text-primary" },
  { label: "Tahun Aktif", value: "3", icon: "solar:calendar-bold", color: "text-secondary" },
  { label: "Kategori Lomba", value: "8+", icon: "solar:layers-bold", color: "text-muted" },
];

export default function PrestasiContent() {
  const [activeTahun, setActiveTahun] = useState("2024");

  const active = PRESTASI_DATA.find((d) => d.tahun === activeTahun);

  return (
    <section className="lg:py-24 py-14 dark:bg-dark">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-yellow-400/10 text-yellow-600 dark:text-yellow-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            🏆 Hall of Fame
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-midnight_text dark:text-white mb-4">
            Prestasi Ambalan
          </h2>
          <p className="text-muted dark:text-white/60 max-w-xl mx-auto text-base">
            Catatan kebanggaan Pramuka Penegak dalam berbagai kompetisi, lomba, dan kejuaraan tingkat lokal hingga nasional.
          </p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {STATS.map((s, i) => (
            <div key={i} className="bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border p-6 flex items-center gap-4">
              <Icon icon={s.icon} className={`${s.color} text-4xl flex-shrink-0`} />
              <div>
                <span className="text-2xl font-bold text-midnight_text dark:text-white">{s.value}</span>
                <p className="text-xs text-muted dark:text-white/50">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Year filter */}
        <div className="flex gap-2 mb-8">
          {PRESTASI_DATA.map((d) => (
            <button
              key={d.tahun}
              onClick={() => setActiveTahun(d.tahun)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                activeTahun === d.tahun
                  ? "bg-primary border-primary text-white shadow-sm shadow-primary/30"
                  : "bg-white dark:bg-dark_card border-border dark:border-dark_border text-midnight_text dark:text-white/70 hover:border-primary/40"
              }`}
            >
              {d.tahun}
            </button>
          ))}
        </div>

        {/* Prestasi Cards */}
        {active && (
          <div className="grid md:grid-cols-2 gap-5">
            {active.pencapaian.map((p, i) => (
              <div
                key={i}
                className={`flex items-start gap-4 p-5 rounded-2xl border transition-all duration-200 ${
                  p.gold
                    ? "bg-yellow-50 dark:bg-yellow-500/5 border-yellow-200 dark:border-yellow-500/20"
                    : "bg-white dark:bg-dark_card border-border dark:border-dark_border"
                }`}
                data-aos="fade-up"
                data-aos-delay={`${i * 80}`}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${p.gold ? "bg-yellow-400/20 text-yellow-500" : "bg-primary/10 text-primary"}`}>
                  <Icon icon={p.icon} className="text-2xl" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                      p.gold
                        ? "bg-yellow-400/20 text-yellow-600 dark:text-yellow-400 border-yellow-400/30"
                        : "bg-primary/10 text-primary border-primary/20"
                    }`}>
                      {p.juara}
                    </span>
                    <span className="text-xs text-muted dark:text-white/40 bg-grey dark:bg-dark px-2 py-0.5 rounded-full border border-border dark:border-dark_border">
                      {p.kategori}
                    </span>
                  </div>
                  <h4 className="font-bold text-midnight_text dark:text-white text-sm leading-snug">{p.nama}</h4>
                  <p className="text-xs text-muted dark:text-white/50 mt-1 flex items-center gap-1">
                    <Icon icon="solar:buildings-3-bold" className="text-primary" />
                    {p.penyelenggara}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Banner */}
        <div className="mt-16 bg-gradient-to-r from-primary to-secondary rounded-2xl p-10 text-center text-white">
          <Icon icon="solar:star-shine-bold" className="text-5xl mb-4 mx-auto block opacity-90" />
          <h3 className="text-2xl font-bold mb-2">Bergabung & Raih Prestasi Bersama</h3>
          <p className="text-white/80 mb-6 max-w-md mx-auto text-sm">
            Jadilah bagian dari generasi pramuka berprestasi. Daftarkan diri dan tunjukkan kemampuanmu untuk ambalan!
          </p>
          <a href="/daftar" className="inline-flex items-center gap-2 bg-white text-primary hover:bg-grey px-6 py-3 rounded-xl font-semibold text-sm transition-colors">
            Daftar Sekarang <Icon icon="solar:arrow-right-linear" />
          </a>
        </div>
      </div>
    </section>
  );
}
