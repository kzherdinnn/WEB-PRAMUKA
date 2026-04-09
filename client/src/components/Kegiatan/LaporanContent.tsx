"use client";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { Eventdata } from "@/app/api/data";
import { format, parseISO, isPast } from "date-fns";
import { id } from "date-fns/locale";
import { useState } from "react";

export default function LaporanContent() {
  const done = Eventdata.filter((e) => isPast(parseISO(e.date)));
  const [selected, setSelected] = useState<string | null>(null);
  const detail = done.find((e) => e.slug === selected);

  return (
    <section className="lg:py-24 py-14 dark:bg-dark">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Dokumentasi Kegiatan
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-midnight_text dark:text-white mb-4">
            Laporan Kegiatan
          </h2>
          <p className="text-muted dark:text-white/60 max-w-xl mx-auto text-base">
            Rekap dan dokumentasi seluruh kegiatan yang telah berhasil dilaksanakan oleh Pramuka Penegak.
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid sm:grid-cols-3 gap-5 mb-14">
          {[
            { icon: "solar:check-circle-bold", label: "Kegiatan Selesai", value: done.length, color: "text-green-500" },
            { icon: "solar:users-group-two-rounded-bold", label: "Total Peserta Terekap", value: "2.400+", color: "text-primary" },
            { icon: "solar:map-point-bold", label: "Kota Pelaksanaan", value: "6 Kota", color: "text-secondary" },
          ].map((s, i) => (
            <div key={i} className="bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border p-6 flex items-center gap-4">
              <Icon icon={s.icon} className={`${s.color} text-4xl flex-shrink-0`} />
              <div>
                <span className="text-2xl font-bold text-midnight_text dark:text-white">{s.value}</span>
                <p className="text-xs text-muted dark:text-white/50">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Report Cards */}
        {done.length === 0 ? (
          <div className="text-center py-20 text-muted dark:text-white/40">
            <Icon icon="solar:document-bold" className="text-5xl mb-4 mx-auto block" />
            <p className="text-lg font-medium">Belum ada laporan kegiatan.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {done.map((event, i) => (
              <button
                key={i}
                onClick={() => setSelected(event.slug === selected ? null : event.slug)}
                className={`text-left group bg-white dark:bg-dark_card rounded-2xl border transition-all duration-200 overflow-hidden ${
                  selected === event.slug ? "border-primary shadow-lg shadow-primary/10" : "border-border dark:border-dark_border hover:border-primary/40"
                }`}
                data-aos="fade-up"
                data-aos-delay={`${i * 80}`}
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center gap-2 text-white text-xs">
                      <Icon icon="solar:calendar-bold" />
                      {format(parseISO(event.date), "d MMMM yyyy", { locale: id })}
                    </div>
                  </div>
                  <span className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
                    ✓ Selesai
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {event.category.split(", ").map((c, ci) => (
                      <span key={ci} className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">{c}</span>
                    ))}
                  </div>
                  <h4 className="font-bold text-midnight_text dark:text-white text-sm leading-snug mb-1 group-hover:text-primary transition-colors">
                    {event.title}
                  </h4>
                  <div className="flex items-center gap-3 text-xs text-muted dark:text-white/40 mt-2">
                    <span className="flex items-center gap-1"><Icon icon="solar:map-point-linear" />{event.location}</span>
                    <span className="flex items-center gap-1"><Icon icon="solar:clock-circle-linear" />{event.duration}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Detail Panel */}
        {detail && (
          <div data-aos="fade-up" className="mt-8 bg-white dark:bg-dark_card rounded-2xl border border-primary shadow-lg shadow-primary/10 overflow-hidden">
            <div className="px-6 py-4 bg-primary/5 border-b border-primary/20 flex items-center justify-between">
              <h3 className="font-bold text-midnight_text dark:text-white">Detail Laporan: {detail.title}</h3>
              <button onClick={() => setSelected(null)} className="text-muted hover:text-primary transition-colors">
                <Icon icon="solar:close-circle-bold" className="text-xl" />
              </button>
            </div>
            <div className="p-6 grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-sm text-muted dark:text-white/60 leading-relaxed mb-4">{detail.detail}</p>
                <div className="space-y-3">
                  {[
                    { icon: "solar:calendar-bold", label: "Tanggal", value: format(parseISO(detail.date), "d MMMM yyyy", { locale: id }) },
                    { icon: "solar:map-point-bold", label: "Lokasi", value: detail.location },
                    { icon: "solar:clock-circle-bold", label: "Durasi", value: detail.duration },
                    { icon: "solar:users-group-two-rounded-bold", label: "Peserta", value: detail.entrants },
                    { icon: "solar:tag-bold", label: "Jenis", value: detail.type },
                  ].map((row, i) => (
                    <div key={i} className="flex gap-3 items-center text-sm">
                      <Icon icon={row.icon} className="text-primary flex-shrink-0" />
                      <span className="text-muted dark:text-white/50 w-20">{row.label}</span>
                      <span className="font-medium text-midnight_text dark:text-white">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="relative rounded-xl overflow-hidden h-40">
                  <Image src={detail.image} alt={detail.title} fill className="object-cover" />
                </div>
                <Link
                  href={`/kegiatan/${detail.slug}`}
                  className="mt-4 flex items-center gap-2 text-sm text-primary font-medium hover:text-darkprimary transition-colors"
                >
                  Lihat halaman kegiatan <Icon icon="solar:arrow-right-linear" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
