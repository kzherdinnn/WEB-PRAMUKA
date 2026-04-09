"use client";
import { Icon } from "@iconify/react";
import { useState } from "react";

const SURAT_TYPES = [
  { jenis: "Surat Keputusan (SK)", icon: "solar:document-bold", kegunaan: "Penetapan kepengurusan, program, atau kebijakan ambalan yang bersifat resmi dan mengikat." },
  { jenis: "Surat Undangan", icon: "solar:letter-bold", kegunaan: "Mengundang anggota, pembina, atau pihak luar untuk menghadiri kegiatan atau rapat." },
  { jenis: "Surat Permohonan", icon: "solar:hand-heart-bold", kegunaan: "Mengajukan permohonan izin, anggaran, atau dukungan kepada pihak sekolah/instansi." },
  { jenis: "Surat Keterangan", icon: "solar:medal-bold", kegunaan: "Menerangkan status keanggotaan atau keaktifan anggota Pramuka secara resmi." },
  { jenis: "Surat Tugas", icon: "solar:case-bold", kegunaan: "Menugaskan anggota untuk mengikuti kegiatan di luar kegiatan rutin ambalan." },
];

const BUKU_ADMINISTRASI = [
  { nama: "Buku Induk Anggota", isi: "Rekap lengkap data seluruh anggota aktif ambalan" },
  { nama: "Buku Kas Keuangan", isi: "Catatan pemasukan dan pengeluaran keuangan ambalan" },
  { nama: "Buku Absensi Latihan", isi: "Daftar hadir anggota pada setiap latihan rutin" },
  { nama: "Buku Agenda Kegiatan", isi: "Jadwal dan catatan seluruh kegiatan yang telah dilaksanakan" },
  { nama: "Buku Notulen Rapat", isi: "Hasil dan keputusan dari setiap musyawarah ambalan" },
  { nama: "Buku Inventaris", isi: "Daftar barang dan perlengkapan milik ambalan beserta kondisinya" },
];

const FORMAT_SURAT = `[NAMA GUGUS DEPAN]
Kwartir Ranting [Nama Kecamatan]
Kwartir Cabang [Nama Kota/Kabupaten]

Nomor   : [Nomor Surat]
Lampiran : [Jumlah/Keterangan]
Perihal  : [Perihal Surat]

[Kota], [Tanggal]

Kepada Yth.
[Nama Penerima]
di Tempat

Dengan hormat,
[Isi surat...]

Atas perhatian dan kerja sama yang baik, kami ucapkan terima kasih.

Hormat kami,
[Jabatan]

[Nama Terang]
NTA. [Nomor]`;

export default function AdministrasiContent() {
  const [showFormat, setShowFormat] = useState(false);

  return (
    <section className="lg:py-24 py-14 dark:bg-dark">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Tata Kelola Ambalan
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-midnight_text dark:text-white mb-4">
            Panduan Administrasi
          </h2>
          <p className="text-muted dark:text-white/60 max-w-2xl mx-auto text-base leading-relaxed">
            Panduan tata kelola administrasi kesekretariatan ambalan Pramuka Penegak — surat menyurat, 
            pembukuan, laporan kegiatan, dan dokumen organisasi.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-14">
          {/* Jenis Surat */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <Icon icon="solar:document-text-bold" className="text-primary" />
              </div>
              <h3 className="font-bold text-midnight_text dark:text-white text-lg">Jenis Surat Resmi</h3>
            </div>
            <div className="space-y-3">
              {SURAT_TYPES.map((s, i) => (
                <div key={i} className="flex gap-3 p-4 bg-white dark:bg-dark_card rounded-xl border border-border dark:border-dark_border">
                  <div className="bg-primary/10 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon icon={s.icon} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-midnight_text dark:text-white text-sm">{s.jenis}</p>
                    <p className="text-muted dark:text-white/50 text-xs mt-1">{s.kegunaan}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Buku Administrasi */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center">
                <Icon icon="solar:notebook-bold" className="text-secondary" />
              </div>
              <h3 className="font-bold text-midnight_text dark:text-white text-lg">Buku Administrasi Wajib</h3>
            </div>
            <div className="space-y-3">
              {BUKU_ADMINISTRASI.map((b, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-white dark:bg-dark_card rounded-xl border border-border dark:border-dark_border">
                  <span className="w-7 h-7 bg-secondary/10 text-secondary rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-midnight_text dark:text-white text-sm">{b.nama}</p>
                    <p className="text-muted dark:text-white/50 text-xs mt-0.5">{b.isi}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Format Surat */}
        <div className="bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border overflow-hidden">
          <button
            onClick={() => setShowFormat(!showFormat)}
            className="w-full flex items-center justify-between px-6 py-4 hover:bg-grey dark:hover:bg-dark transition-colors"
          >
            <div className="flex items-center gap-3">
              <Icon icon="solar:document-text-bold" className="text-primary text-xl" />
              <div className="text-left">
                <p className="font-semibold text-midnight_text dark:text-white text-sm">Format Surat Resmi Ambalan</p>
                <p className="text-xs text-muted dark:text-white/50">Klik untuk melihat template</p>
              </div>
            </div>
            <Icon icon={showFormat ? "solar:alt-arrow-up-bold" : "solar:alt-arrow-down-bold"} className="text-muted" />
          </button>
          {showFormat && (
            <div className="border-t border-border dark:border-dark_border px-6 py-5">
              <pre className="bg-grey dark:bg-dark rounded-xl p-5 text-xs text-muted dark:text-white/60 font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap">
                {FORMAT_SURAT}
              </pre>
            </div>
          )}
        </div>

        {/* Tips */}
        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          {[
            { icon: "solar:shield-check-bold", title: "Nomor Surat Urut", desc: "Gunakan penomoran berurutan setiap tahun periode kepengurusan" },
            { icon: "solar:archive-bold", title: "Arsip Semua Dokumen", desc: "Simpan file digital & hardcopy untuk setiap surat keluar" },
            { icon: "solar:calendar-bold", title: "Laporan Berkala", desc: "Buat laporan bulanan kepada pembina dan kwartir ranting" },
          ].map((tip, i) => (
            <div key={i} className="p-5 bg-primary/5 border border-primary/20 rounded-xl text-center">
              <Icon icon={tip.icon} className="text-primary text-3xl mx-auto mb-3 block" />
              <p className="font-semibold text-midnight_text dark:text-white text-sm mb-1">{tip.title}</p>
              <p className="text-muted dark:text-white/50 text-xs">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
