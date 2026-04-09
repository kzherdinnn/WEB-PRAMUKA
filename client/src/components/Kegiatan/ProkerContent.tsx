"use client";
import { Icon } from "@iconify/react";
import { useState } from "react";

const PROKER_DATA = [
  {
    bidang: "Kegiatan & Operasional",
    icon: "solar:flag-bold",
    color: "primary",
    programs: [
      { nama: "Latihan Rutin Pekanan", sasaran: "Seluruh Anggota", waktu: "Setiap Jumat", status: "Berlangsung" },
      { nama: "Pelantikan Bantara & Laksana", sasaran: "Calon Penegak", waktu: "April 2025", status: "Rencana" },
      { nama: "Perkemahan Sabtu Minggu (Persami)", sasaran: "Seluruh Anggota", waktu: "Mei 2025", status: "Rencana" },
      { nama: "Jambore Ambalan", sasaran: "Penegak Aktif", waktu: "Juli 2025", status: "Rencana" },
    ],
  },
  {
    bidang: "Bakti Sosial & Lingkungan",
    icon: "solar:heart-bold",
    color: "secondary",
    programs: [
      { nama: "Donor Darah Sukarela", sasaran: "Anggota & Umum", waktu: "Maret 2025", status: "Berlangsung" },
      { nama: "Penghijauan Lingkungan Sekolah", sasaran: "Seluruh Anggota", waktu: "Juni 2025", status: "Rencana" },
      { nama: "Pramuka Peduli Bencana", sasaran: "Relawan Terlatih", waktu: "Kondisional", status: "Siaga" },
      { nama: "Bakti Sosial Desa Mitra", sasaran: "Seluruh Anggota", waktu: "Agustus 2025", status: "Rencana" },
    ],
  },
  {
    bidang: "Pendidikan & Kecakapan",
    icon: "solar:book-bold",
    color: "primary",
    programs: [
      { nama: "Kursus Teknik Kepramukaan (Tekpram)", sasaran: "Anggota Baru", waktu: "Februari 2025", status: "Selesai" },
      { nama: "Pelatihan PPGD & P3K", sasaran: "Seluruh Anggota", waktu: "April 2025", status: "Rencana" },
      { nama: "Workshop Kepemimpinan", sasaran: "Pengurus Ambalan", waktu: "Mei 2025", status: "Rencana" },
      { nama: "Seminar Scoutpreneur", sasaran: "Penegak Peminatan", waktu: "Oktober 2025", status: "Rencana" },
    ],
  },
  {
    bidang: "Kompetisi & Prestasi",
    icon: "solar:trophy-bold",
    color: "secondary",
    programs: [
      { nama: "Lomba Cerdas Tangkas Antar Sekolah", sasaran: "Tim Terpilih", waktu: "Maret 2025", status: "Berlangsung" },
      { nama: "Lomba Pionering & LKBB", sasaran: "Tim Inti", waktu: "Agustus 2025", status: "Rencana" },
      { nama: "Pesta Siaga Cabang", sasaran: "Penggalang Binaan", waktu: "September 2025", status: "Rencana" },
      { nama: "Raimuna Kecamatan", sasaran: "Delegasi Ambalan", waktu: "November 2025", status: "Rencana" },
    ],
  },
];

const STATUS_CONFIG: Record<string, { color: string; icon: string }> = {
  "Berlangsung": { color: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20", icon: "solar:play-circle-bold" },
  "Rencana": { color: "bg-primary/10 text-primary border-primary/20", icon: "solar:calendar-bold" },
  "Selesai": { color: "bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20", icon: "solar:check-circle-bold" },
  "Siaga": { color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20", icon: "solar:bell-bold" },
};

export default function ProkerContent() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="lg:py-24 py-14 dark:bg-dark">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Tahun Anggaran 2025
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-midnight_text dark:text-white mb-4">
            Program Kerja Ambalan
          </h2>
          <p className="text-muted dark:text-white/60 max-w-2xl mx-auto text-base leading-relaxed">
            Rencana kegiatan tahunan yang disusun untuk mengembangkan potensi anggota Pramuka Penegak 
            di berbagai bidang kepemimpinan, kecakapan, dan pengabdian masyarakat.
          </p>
        </div>

        {/* Stat Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {[
            { label: "Total Program", value: "16", icon: "solar:checklist-minimalistic-bold", suffix: "program" },
            { label: "Berlangsung", value: "3", icon: "solar:play-circle-bold", suffix: "aktif" },
            { label: "Rencana Kegiatan", value: "12", icon: "solar:calendar-bold", suffix: "tertunda" },
            { label: "Sudah Selesai", value: "1", icon: "solar:check-circle-bold", suffix: "terlaksana" },
          ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border p-6 flex items-center gap-4">
              <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                <Icon icon={stat.icon} width={24} height={24} />
              </div>
              <div>
                <span className="text-2xl font-bold text-midnight_text dark:text-white">{stat.value}</span>
                <p className="text-xs text-muted dark:text-white/50">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8">
          {PROKER_DATA.map((b, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${
                activeTab === i
                  ? "bg-primary text-white border-primary shadow-sm shadow-primary/30"
                  : "bg-white dark:bg-dark_card border-border dark:border-dark_border text-midnight_text dark:text-white/70 hover:border-primary/40"
              }`}
            >
              <Icon icon={b.icon} />
              {b.bidang}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border overflow-hidden">
          <div className="px-6 py-4 border-b border-border dark:border-dark_border bg-grey dark:bg-dark flex items-center gap-3">
            <Icon icon={PROKER_DATA[activeTab].icon} className="text-primary text-xl" />
            <h3 className="font-semibold text-midnight_text dark:text-white">{PROKER_DATA[activeTab].bidang}</h3>
            <span className="ml-auto text-xs text-muted dark:text-white/40">{PROKER_DATA[activeTab].programs.length} program</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border dark:border-dark_border">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted dark:text-white/50 uppercase tracking-wider">#</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted dark:text-white/50 uppercase tracking-wider">Nama Program</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted dark:text-white/50 uppercase tracking-wider">Sasaran</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted dark:text-white/50 uppercase tracking-wider">Waktu</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted dark:text-white/50 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border dark:divide-dark_border">
                {PROKER_DATA[activeTab].programs.map((p, i) => {
                  const statusCfg = STATUS_CONFIG[p.status] || STATUS_CONFIG["Rencana"];
                  return (
                    <tr key={i} className="hover:bg-grey dark:hover:bg-dark transition-colors">
                      <td className="px-6 py-4 text-sm text-muted dark:text-white/40">{i + 1}</td>
                      <td className="px-6 py-4">
                        <span className="font-medium text-midnight_text dark:text-white text-sm">{p.nama}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted dark:text-white/60">{p.sasaran}</td>
                      <td className="px-6 py-4 text-sm text-muted dark:text-white/60">
                        <span className="flex items-center gap-1">
                          <Icon icon="solar:calendar-linear" className="text-primary" />
                          {p.waktu}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${statusCfg.color}`}>
                          <Icon icon={statusCfg.icon} className="text-xs" />
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Note */}
        <div className="mt-8 bg-primary/5 border border-primary/20 rounded-xl px-6 py-4 flex items-start gap-3">
          <Icon icon="solar:info-circle-bold" className="text-primary text-xl mt-0.5 flex-shrink-0" />
          <p className="text-sm text-muted dark:text-white/60 leading-relaxed">
            Program Kerja ini disusun berdasarkan musyawarah ambalan dan dapat mengalami penyesuaian sesuai kebutuhan dan kondisi organisasi. 
            Untuk informasi lebih lanjut, hubungi sekretariat Pramuka Penegak.
          </p>
        </div>
      </div>
    </section>
  );
}
