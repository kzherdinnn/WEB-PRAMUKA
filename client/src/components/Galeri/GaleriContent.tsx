"use client";
import { useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";

const PHOTOS = [
  { id: 1, src: "/images/causes/cause-1.jpg", alt: "Perkemahan Wirakarya", kegiatan: "Perkemahan", tahun: "2024" },
  { id: 2, src: "/images/causes/cause-2.jpg", alt: "Pelantikan Bantara", kegiatan: "Pelantikan", tahun: "2024" },
  { id: 3, src: "/images/causes/cause-3.jpg", alt: "Latihan SAR", kegiatan: "SAR", tahun: "2024" },
  { id: 4, src: "/images/causes/cause-4.jpg", alt: "Pramuka Peduli Bencana", kegiatan: "Bakti", tahun: "2024" },
  { id: 5, src: "/images/causes/cause-5.jpg", alt: "Penghijauan Mangrove", kegiatan: "Lingkungan", tahun: "2024" },
  { id: 6, src: "/images/causes/cause-6.jpg", alt: "Raimuna Cabang", kegiatan: "Raimuna", tahun: "2024" },
  { id: 7, src: "/images/causes/cause-7.jpg", alt: "Lomba Tingkat", kegiatan: "Lomba", tahun: "2023" },
  { id: 8, src: "/images/causes/cause-8.jpg", alt: "Donor Darah", kegiatan: "Bakti", tahun: "2023" },
  { id: 9, src: "/images/causes/cause-9.jpg", alt: "Scoutpreneur", kegiatan: "Pendidikan", tahun: "2023" },
  { id: 10, src: "/images/event/event-1.jpg", alt: "Jambore Nasional", kegiatan: "Perkemahan", tahun: "2024" },
  { id: 11, src: "/images/event/event-2.jpg", alt: "Pelatihan Bencana", kegiatan: "SAR", tahun: "2024" },
  { id: 12, src: "/images/event/event-3.jpg", alt: "Cerdas Tangkas", kegiatan: "Lomba", tahun: "2024" },
];

const VIDEOS = [
  { id: 1, title: "Highlight Jambore Nasional 2024", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", kegiatan: "Perkemahan" },
  { id: 2, title: "Kegiatan Bakti Sosial Pramuka", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", kegiatan: "Bakti" },
  { id: 3, title: "Pelantikan Penegak Bantara", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", kegiatan: "Pelantikan" },
];

const ALL_KEGIATAN = ["Semua", ...Array.from(new Set(PHOTOS.map((p) => p.kegiatan)))];
const ALL_TAHUN = ["Semua", ...Array.from(new Set(PHOTOS.map((p) => p.tahun)))];

export default function GaleriContent() {
  const [filterKegiatan, setFilterKegiatan] = useState("Semua");
  const [filterTahun, setFilterTahun] = useState("Semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"foto" | "video">("foto");

  const filtered = PHOTOS.filter((p) => {
    const matchKeg = filterKegiatan === "Semua" || p.kegiatan === filterKegiatan;
    const matchThn = filterTahun === "Semua" || p.tahun === filterTahun;
    return matchKeg && matchThn;
  });

  const lightboxPhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  const goNext = () => {
    if (lightboxIndex !== null) setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };
  const goPrev = () => {
    if (lightboxIndex !== null) setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };


  return (
    <section className="lg:py-24 py-14 dark:bg-dark px-4">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl)">

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-grey dark:bg-darkmode p-1 rounded-xl w-fit">
          {(["foto", "video"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${
                activeTab === tab
                  ? "bg-primary text-white shadow-sm"
                  : "text-muted dark:text-white/50 hover:text-midnight_text dark:hover:text-white"
              }`}
            >
              {tab === "foto" ? <><Icon icon="solar:camera-bold" className="inline mr-1" /> Foto</> : <><Icon icon="solar:videocamera-bold" className="inline mr-1" /> Video</>}
            </button>
          ))}
        </div>

        {activeTab === "foto" && (
          <>
            {/* Filters */}
            <div className="flex flex-wrap gap-3 mb-8">
              <div className="flex flex-wrap gap-2">
                <span className="text-sm font-medium text-muted dark:text-white/50 self-center pr-1">Kegiatan:</span>
                {ALL_KEGIATAN.map((k) => (
                  <button
                    key={k}
                    onClick={() => setFilterKegiatan(k)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                      filterKegiatan === k
                        ? "bg-primary border-primary text-white"
                        : "border-border dark:border-dark_border text-midnight_text dark:text-white/70 hover:border-primary/50"
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-sm font-medium text-muted dark:text-white/50 self-center pr-1">Tahun:</span>
                {ALL_TAHUN.map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilterTahun(t)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                      filterTahun === t
                        ? "bg-secondary border-secondary text-white"
                        : "border-border dark:border-dark_border text-midnight_text dark:text-white/70 hover:border-secondary/50"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Masonry Grid */}
            {filtered.length === 0 ? (
              <div className="text-center py-20 text-muted dark:text-white/40">
                <p className="text-4xl mb-3 text-muted"><Icon icon="solar:camera-bold" /></p>
                <p>Tidak ada foto untuk filter ini.</p>
              </div>
            ) : (
              <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                {filtered.map((photo) => (
                  <div
                    key={photo.id}
                    className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl border border-border dark:border-dark_border"
                    onClick={() => setLightboxIndex(filtered.indexOf(photo))}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={400}
                      height={300}
                      className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                        <span className="text-3xl text-white"><Icon icon="solar:magnifer-bold" /></span>
                        <p className="text-white text-xs font-medium mt-1">{photo.alt}</p>
                      </div>
                    </div>
                    <div className="absolute bottom-2 left-2">
                      <span className="px-2 py-0.5 rounded-full text-white text-[10px] font-medium bg-black/50 backdrop-blur-sm">
                        {photo.kegiatan} · {photo.tahun}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "video" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIDEOS.map((v) => (
              <div key={v.id} className="rounded-xl overflow-hidden border border-border dark:border-dark_border">
                <div className="aspect-video w-full">
                  <iframe
                    src={v.url}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
                <div className="p-4">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary mb-2 inline-block">
                    {v.kegiatan}
                  </span>
                  <h5 className="text-sm font-semibold text-midnight_text dark:text-white">{v.title}</h5>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close */}
          <button
            className="absolute top-4 right-4 text-white text-3xl leading-none hover:text-grey transition-colors z-10"
            onClick={() => setLightboxIndex(null)}
          >
            <Icon icon="solar:close-circle-bold" className="text-3xl" />
          </button>
          {/* Prev */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-4xl hover:text-primary transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
          >
            ‹
          </button>
          {/* Next */}
          <button
            className="absolute right-14 top-1/2 -translate-y-1/2 text-white text-4xl hover:text-primary transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); goNext(); }}
          >
            ›
          </button>
          <div className="max-w-4xl max-h-[90vh] relative" onClick={(e) => e.stopPropagation()}>
            <Image
              src={lightboxPhoto.src}
              alt={lightboxPhoto.alt}
              width={1200}
              height={800}
              className="rounded-xl max-h-[85vh] w-auto object-contain"
            />
            <p className="text-white text-center text-sm mt-3 opacity-70">{lightboxPhoto.alt} ({(lightboxIndex ?? 0) + 1}/{filtered.length})</p>
          </div>
        </div>
      )}
    </section>
  );
}
