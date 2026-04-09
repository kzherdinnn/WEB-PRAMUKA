"use client";
import { Icon } from "@iconify/react";
import { useState } from "react";

const MAKNA_UNSUR = [
  { simbol: "🌱", nama: "Tunas Kelapa", makna: "Lambang Gerakan Pramuka adalah Tunas Kelapa. Pohon kelapa dapat tumbuh di mana saja, melambangkan sifat anggota Pramuka yang kuat dan adaptif." },
  { simbol: "⬢", nama: "Bingkai Segi Lima", makna: "Melambangkan ideologi Pramuka yang berlandaskan Pancasila — lima sila sebagai dasar negara dan pedoman hidup." },
  { simbol: "🟢", nama: "Warna Hijau", makna: "Melambangkan kehidupan, kesuburan, dan harapan. Pramuka adalah organisasi yang terus tumbuh dan berkembang." },
  { simbol: "⭐", nama: "Bintang Sudut Lima", makna: "Melambangkan Tri Satya Pramuka dan ketuhanan, serta cita-cita yang luhur." },
  { simbol: "🌿", nama: "Dua Daun Bersilang", makna: "Melambangkan lambang kehidupan dan dua buah daun yang melambangkan dua macam satuan Pramuka, putra dan putri." },
];

const JENIS_LAMBANG = [
  {
    nama: "Lambang Gerakan Pramuka",
    deskripsi: "Tunas Kelapa (Cikal) adalah lambang resmi Gerakan Pramuka Indonesia yang ditetapkan berdasarkan Anggaran Dasar Gerakan Pramuka.",
    warna: "Hijau & Kuning Emas",
    dasar: "Keputusan Presiden No. 238 Tahun 1961",
  },
  {
    nama: "Lambang Kwartir Nasional",
    deskripsi: "Lambang khusus Kwarnas yang digunakan sebagai identitas organisasi di tingkat nasional.",
    warna: "Hijau, Merah, Putih",
    dasar: "SK Kwarnas No. 203 Tahun 2011",
  },
  {
    nama: "Lambang Kwartir Daerah",
    deskripsi: "Setiap Kwartir Daerah memiliki lambang tersendiri yang disesuaikan dengan ciri khas dan budaya masing-masing daerah.",
    warna: "Bervariasi",
    dasar: "SK Kwarda masing-masing",
  },
];

export default function LogoLambang() {
  const [activeTab, setActiveTab] = useState<"makna" | "jenis" | "penggunaan">("makna");

  return (
    <section className="lg:py-24 py-14 dark:bg-dark">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Identitas Visual
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-midnight_text dark:text-white mb-4">
            Logo & Lambang Pramuka
          </h2>
          <p className="text-muted dark:text-white/60 max-w-2xl mx-auto text-base leading-relaxed">
            Lambang Gerakan Pramuka adalah "Tunas Kelapa" yang mengandung filosofi mendalam tentang 
            semangat pengabdian, kepemimpinan, dan cinta tanah air.
          </p>
        </div>

        {/* Hero Visual */}
        <div className="rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 p-10 md:p-16 flex flex-col md:flex-row gap-10 items-center mb-14">
          <div className="flex-shrink-0 w-40 h-40 md:w-56 md:h-56 bg-white dark:bg-dark_card rounded-full shadow-2xl flex items-center justify-center border-4 border-primary/20">
            <span className="text-8xl md:text-9xl">🌿</span>
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-midnight_text dark:text-white mb-3">Tunas Kelapa (Cikal)</h3>
            <p className="text-muted dark:text-white/70 leading-relaxed mb-4 text-sm md:text-base">
              Tunas Kelapa adalah lambang resmi Gerakan Pramuka Indonesia yang dipilih karena pohon kelapa 
              dapat tumbuh subur di mana saja, melambangkan anggota Pramuka yang sanggup beradaptasi dan 
              bermanfaat di mana pun berada.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="bg-white dark:bg-dark_card border border-border dark:border-dark_border px-4 py-2 rounded-xl text-sm font-medium text-midnight_text dark:text-white flex items-center gap-2">
                <Icon icon="solar:calendar-bold" className="text-primary" />
                Ditetapkan 14 Agustus 1961
              </span>
              <span className="bg-white dark:bg-dark_card border border-border dark:border-dark_border px-4 py-2 rounded-xl text-sm font-medium text-midnight_text dark:text-white flex items-center gap-2">
                <Icon icon="solar:shield-keyhole-bold" className="text-primary" />
                Hak Cipta Kwarnas
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {([
            { key: "makna", label: "Makna Unsur", icon: "solar:info-circle-bold" },
            { key: "jenis", label: "Jenis Lambang", icon: "solar:layers-bold" },
            { key: "penggunaan", label: "Aturan Penggunaan", icon: "solar:shield-check-bold" },
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${
                activeTab === tab.key
                  ? "bg-primary text-white border-primary shadow-sm"
                  : "bg-white dark:bg-dark_card border-border dark:border-dark_border text-midnight_text dark:text-white/70 hover:border-primary/40"
              }`}
            >
              <Icon icon={tab.icon} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "makna" && (
          <div className="grid md:grid-cols-2 gap-5">
            {MAKNA_UNSUR.map((u, i) => (
              <div key={i} className="flex gap-4 items-start p-5 bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border" data-aos="fade-up" data-aos-delay={`${i * 80}`}>
                <div className="text-4xl flex-shrink-0">{u.simbol}</div>
                <div>
                  <h4 className="font-bold text-midnight_text dark:text-white mb-1">{u.nama}</h4>
                  <p className="text-sm text-muted dark:text-white/60 leading-relaxed">{u.makna}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "jenis" && (
          <div className="space-y-5">
            {JENIS_LAMBANG.map((j, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border" data-aos="fade-up" data-aos-delay={`${i * 80}`}>
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon icon="solar:shield-bold" className="text-primary text-xl" />
                </div>
                <div>
                  <h4 className="font-bold text-midnight_text dark:text-white mb-1">{j.nama}</h4>
                  <p className="text-sm text-muted dark:text-white/60 mb-3">{j.deskripsi}</p>
                  <div className="flex flex-wrap gap-3 text-xs">
                    <span className="flex items-center gap-1.5 text-muted dark:text-white/50">
                      <Icon icon="solar:palette-bold" className="text-primary" />
                      Warna: {j.warna}
                    </span>
                    <span className="flex items-center gap-1.5 text-muted dark:text-white/50">
                      <Icon icon="solar:document-bold" className="text-primary" />
                      {j.dasar}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "penggunaan" && (
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: "solar:check-circle-bold", color: "text-green-500", title: "Boleh Digunakan", items: ["Pada seragam Pramuka resmi", "Pada kegiatan Pramuka yang sah", "Pada publikasi resmi Kwartir", "Pada plakat dan souvenir resmi", "Pada spanduk kegiatan Pramuka"] },
              { icon: "solar:close-circle-bold", color: "text-red-500", title: "Tidak Boleh Digunakan", items: ["Untuk kepentingan komersial tanpa izin", "Pada produk yang tidak berkaitan Pramuka", "Dimodifikasi tanpa sepengetahuan Kwarnas", "Digunakan oleh non-anggota Pramuka tanpa izin", "Pada konteks yang merendahkan Pramuka"] },
            ].map((rule, i) => (
              <div key={i} className="bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border p-6">
                <h4 className={`font-bold text-base mb-4 flex items-center gap-2 ${rule.color}`}>
                  <Icon icon={rule.icon} />
                  {rule.title}
                </h4>
                <ul className="space-y-2.5">
                  {rule.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-muted dark:text-white/60">
                      <Icon icon={rule.icon} className={`${rule.color} mt-0.5 flex-shrink-0 text-sm`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
