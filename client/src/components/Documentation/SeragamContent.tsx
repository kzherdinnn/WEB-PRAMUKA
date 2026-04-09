"use client";
import { Icon } from "@iconify/react";
import Image from "next/image";

const ATRIBUT_DATA = [
  { nama: "Tutup Kepala", desc: "Baret (Putra) dan Boni (Putri) dengan emblem tunas kelapa di kiri (baret) atau depan (boni)." },
  { nama: "Setangan Leher (Hasduk)", desc: "Kain segitiga berwarna merah putih, dipakai dengan ring setangan leher." },
  { nama: "Baju Pramuka", desc: "Warna coklat muda, lengan pendek (putra) atau panjang (putri/putra). Dilengkapi saku dada." },
  { nama: "Celana / Rok", desc: "Warna coklat tua. Celana panjang untuk putra. Rok panjang/pendek atau celana panjang untuk putri." },
  { nama: "Tanda Pangkat & Jabatan", desc: "Tanda Kecakapan Umum (Bantara/Laksana) di pundak. Tanda jabatan (Pradana, dll) di saku kanan." },
  { nama: "Tanda Pengenal Kelompok", desc: "Pita wilayah, pita nomor gudep, badge daerah di lengan kanan. Sangga di lengan kiri." },
  { nama: "Tanda Kecakapan Khusus", desc: "TKK dipasang di lengan kanan (maksimal 5 buah) atau pada selempang (tetampan)." }
];

export default function SeragamContent() {
  return (
    <section className="lg:py-24 py-14 dark:bg-dark">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Pakaian Seragam Pramuka
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-midnight_text dark:text-white mb-4">
            Aturan Seragam & Atribut
          </h2>
          <p className="text-muted dark:text-white/60 max-w-2xl mx-auto text-base leading-relaxed">
            Panduan kelengkapan Pakaian Seragam Pramuka (PSP) dan tata letak pemasangan atribut / Tanda Pengenal Gerakan Pramuka untuk golongan Penegak.
          </p>
        </div>

        {/* Visual Seragam Placeholder - Replace image src if available */}
        <div className="mb-16 bg-gradient-to-r from-grey to-light_grey dark:from-dark_card dark:to-darkmode rounded-3xl p-8 flex flex-col items-center justify-center border border-border dark:border-dark_border min-h-[300px] text-center">
             <Icon icon="solar:user-id-bold" className="text-primary text-6xl mb-4" />
             <h3 className="text-xl font-bold text-midnight_text dark:text-white mb-2">Ilustrasi Seragam Penegak</h3>
             <p className="text-sm text-muted dark:text-white/60">Pastikan pemasangan atribut sesuai dengan SK Kwarnas Tentang Petunjuk Penyelenggaraan Pakaian Seragam Pramuka.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          <div>
            <div className="flex items-center gap-3 mb-6 pb-2 border-b-2 border-primary w-fit">
              <Icon icon="solar:info-square-bold" className="text-primary text-2xl" />
              <h3 className="text-2xl font-bold text-midnight_text dark:text-white">Standar Atribut</h3>
            </div>
            <div className="space-y-4">
              {ATRIBUT_DATA.map((item, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-grey dark:hover:bg-dark_card transition-colors border border-transparent hover:border-border dark:hover:border-dark_border">
                   <div className="bg-primary/10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-primary font-bold text-xs mt-1">
                      {index + 1}
                   </div>
                   <div>
                     <h4 className="font-semibold text-midnight_text dark:text-white">{item.nama}</h4>
                     <p className="text-sm text-muted dark:text-white/60 mt-1 leading-relaxed">{item.desc}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-6 pb-2 border-b-2 border-secondary w-fit">
                <Icon icon="solar:layers-minimalistic-bold" className="text-secondary text-2xl" />
                <h3 className="text-2xl font-bold text-midnight_text dark:text-white">Jenis Pakaian Seragam</h3>
              </div>
              <div className="grid gap-4">
                {[
                  { nama: "Pakaian Seragam Harian (PSH)", isi: "Dikenakan pada waktu mengikuti upacara, kegiatan rutin, atau saat bertindak sebagai wakil Gerakan Pramuka." },
                  { nama: "Pakaian Seragam Lapangan (PDL)", isi: "Dirancang khusus agar kuat dan nyaman untuk kegiatan di alam terbuka (berkemah, bakti, dsb)." },
                  { nama: "Pakaian Seragam Resmi", isi: "Dikenakan pada acara resmi nasional/internasional, atau saat menghadap pejabat negara." }
                ].map((jenis, i) => (
                  <div key={i} className="bg-white dark:bg-dark_card border border-border dark:border-dark_border rounded-xl p-5 shadow-sm border-l-4 border-l-secondary">
                    <h4 className="font-bold text-midnight_text dark:text-white mb-1.5">{jenis.nama}</h4>
                    <p className="text-sm text-muted dark:text-white/60">{jenis.isi}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-500/10 border border-yellow-200 dark:border-yellow-500/20 rounded-2xl p-6">
              <h4 className="font-bold text-yellow-800 dark:text-yellow-400 flex items-center gap-2 mb-3">
                 <Icon icon="solar:shield-warning-bold" /> Penting!
              </h4>
              <p className="text-sm text-yellow-700 dark:text-yellow-500/80 leading-relaxed mb-4">
                Tanda kecakapan (TKU/TKK) dan tanda penghargaan hanya boleh dipakai jika anggota Pramuka tersebut secara sah telah diuji dan berhak memakainya.
              </p>
              <div className="flex items-center gap-2 text-primary font-medium text-sm hover:underline cursor-pointer">
                 Lihat SK Kwarnas terkait Pakaian Seragam <Icon icon="solar:arrow-right-linear" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
