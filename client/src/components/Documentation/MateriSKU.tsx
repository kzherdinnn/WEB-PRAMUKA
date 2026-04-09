"use client";
import { Icon } from "@iconify/react";
import { useState } from "react";

const SKU_BANTARA = [
  { no: 1, materi: "Agama & Keyakinan", detail: "Menjalankan ibadah sesuai agama, memahami Tri Satya & Dasa Darma" },
  { no: 2, materi: "Pancasila & UUD 1945", detail: "Dapat menyebutkan dan mengamalkan sila-sila Pancasila" },
  { no: 3, materi: "Pengetahuan Kepramukaan", detail: "Mengenal sejarah Pramuka, Kode Kehormatan, dan sistem ambalan" },
  { no: 4, materi: "Teknik Kepramukaan", detail: "Menguasai pionering, sandi dasar, semaphore, dan morse" },
  { no: 5, materi: "Kesehatan & Gizi", detail: "Paham gizi seimbang, PHBS, dan pertolongan pertama dasar" },
  { no: 6, materi: "Organisasi & Kepemimpinan", detail: "Paham struktur ambalan, dapat memimpin penggalang" },
  { no: 7, materi: "Lingkungan Hidup", detail: "Aktif dalam kegiatan pelestarian lingkungan di sekitar sekolah" },
  { no: 8, materi: "Kewirausahaan", detail: "Memiliki prakarya atau usaha kecil sederhana yang mandiri" },
];

const SKU_LAKSANA = [
  { no: 1, materi: "Spiritual & Moral", detail: "Menjadi contoh dalam kehidupan beragama dan berperilaku baik" },
  { no: 2, materi: "Organisasi Pramuka", detail: "Memahami AD/ART Gerakan Pramuka serta kebijakan Kwarnas" },
  { no: 3, materi: "Kepemimpinan Lanjutan", detail: "Mampu memimpin pasukan dan melatih anggota di bawahnya" },
  { no: 4, materi: "Tekpram Lanjutan", detail: "Menguasai pionering tingkat lanjut, navigasi darat, dan survival" },
  { no: 5, materi: "P3K & Kesehatan", detail: "Mampu melakukan PPGD dasar dan bertindak sebagai penolong" },
  { no: 6, materi: "Wira Usaha", detail: "Memiliki usaha nyata atau proyek kewirausahaan berkelanjutan" },
  { no: 7, materi: "Teknologi & Inovasi", detail: "Memanfaatkan teknologi digital untuk keperluan positif" },
  { no: 8, materi: "Bakti Masyarakat", detail: "Telah aktif berkontribusi dalam minimal 3 kegiatan bakti sosial" },
];

const SKK_BIDANG = [
  { bidang: "Kesehatan & Keselamatan", keahlian: ["PPGD Dasar", "Pemadam Kebakaran", "Pendakian & Survival", "Renang & Water Rescue"] },
  { bidang: "Keterampilan Hidup", keahlian: ["Pengolahan Pangan", "Kerajinan Tangan", "Menjahit & Tekstil", "Bercocok Tanam"] },
  { bidang: "Seni & Budaya", keahlian: ["Seni Tari Daerah", "Musik Tradisional", "Teater & Drama", "Fotografi"] },
  { bidang: "Teknologi & Komunikasi", keahlian: ["Jurnalistik/Blog", "Teknologi Informasi", "Radiokomunikasi", "Pengolahan Video"] },
  { bidang: "Sosial Kemasyarakatan", keahlian: ["Pemberdayaan Masyarakat", "Bahasa Asing", "Penegakan Hukum", "Lingkungan Hidup"] },
];

export default function MateriSKU() {
  const [activeTab, setActiveTab] = useState<"bantara" | "laksana" | "skk">("bantara");

  return (
    <section className="lg:py-24 py-14 dark:bg-dark">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Referensi Kecakapan
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-midnight_text dark:text-white mb-4">
            Materi SKU & SKK
          </h2>
          <p className="text-muted dark:text-white/60 max-w-2xl mx-auto text-base leading-relaxed">
            Panduan Syarat Kecakapan Umum (SKU) dan Syarat Kecakapan Khusus (SKK) sebagai acuan 
            pembinaan dan pelantikan Pramuka Penegak Bantara dan Laksana.
          </p>
        </div>

        {/* Alert */}
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-start gap-3 mb-10">
          <Icon icon="solar:info-circle-bold" className="text-primary text-xl mt-0.5 flex-shrink-0" />
          <p className="text-sm text-muted dark:text-white/60 leading-relaxed">
            Materi SKU ini merupakan rangkuman pokok dari panduan resmi Kwartir Nasional. 
            Untuk versi lengkap dan resmi, silakan unduh buku SKU dari website Kwartir Nasional Gerakan Pramuka.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {([
            { key: "bantara", label: "SKU Bantara", icon: "solar:star-bold" },
            { key: "laksana", label: "SKU Laksana", icon: "solar:star-shine-bold" },
            { key: "skk", label: "SKK (Kecakapan Khusus)", icon: "solar:medal-bold" },
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all border ${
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

        {/* SKU Content */}
        {(activeTab === "bantara" || activeTab === "laksana") && (
          <>
            <div className="bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border overflow-hidden mb-6">
              <div className="px-6 py-4 bg-grey dark:bg-dark border-b border-border dark:border-dark_border flex items-center gap-3">
                <Icon icon={activeTab === "bantara" ? "solar:star-bold" : "solar:star-shine-bold"} className="text-primary" />
                <h3 className="font-semibold text-midnight_text dark:text-white">
                  Syarat Kecakapan Umum — Penegak {activeTab === "bantara" ? "Bantara" : "Laksana"}
                </h3>
              </div>
              <div className="divide-y divide-border dark:divide-dark_border">
                {(activeTab === "bantara" ? SKU_BANTARA : SKU_LAKSANA).map((item) => (
                  <div key={item.no} className="flex items-start gap-4 px-6 py-4 hover:bg-grey dark:hover:bg-dark transition-colors">
                    <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {item.no}
                    </span>
                    <div>
                      <p className="font-semibold text-midnight_text dark:text-white text-sm">{item.materi}</p>
                      <p className="text-muted dark:text-white/50 text-xs mt-1">{item.detail}</p>
                    </div>
                    <Icon icon="solar:check-circle-bold" className="text-primary ml-auto mt-1 flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* SKK Content */}
        {activeTab === "skk" && (
          <div className="grid md:grid-cols-2 gap-5">
            {SKK_BIDANG.map((b, i) => (
              <div key={i} className="bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border p-5" data-aos="fade-up" data-aos-delay={`${i * 80}`}>
                <h4 className="font-bold text-midnight_text dark:text-white mb-3 flex items-center gap-2 text-sm">
                  <Icon icon="solar:medal-bold" className="text-primary" />
                  {b.bidang}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {b.keahlian.map((k, ki) => (
                    <span key={ki} className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-medium border border-primary/20">
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Download CTA */}
        <div className="mt-12 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-center text-white">
          <Icon icon="solar:download-bold" className="text-4xl mb-3 mx-auto block" />
          <h3 className="text-xl font-bold mb-2">Download Buku SKU Resmi</h3>
          <p className="text-white/80 mb-5 text-sm max-w-md mx-auto">
            Unduh buku panduan SKU dan SKK lengkap dari Kwartir Nasional Gerakan Pramuka secara gratis.
          </p>
          <a
            href="https://www.pramuka.or.id"
            target="_blank"
            className="inline-flex items-center gap-2 bg-white text-primary hover:bg-grey px-6 py-3 rounded-xl font-semibold text-sm transition-colors"
          >
            Kunjungi Kwarnas.or.id <Icon icon="solar:arrow-right-up-linear" />
          </a>
        </div>
      </div>
    </section>
  );
}
