"use client";
import { Icon } from "@iconify/react";
import Link from "next/link";
import Image from "next/image";
import { Eventdata } from "@/app/api/data";
import { format, parseISO, isPast } from "date-fns";
import { id } from "date-fns/locale";

export default function AgendaContent() {
  const upcoming = Eventdata.filter((e) => !isPast(parseISO(e.date)));
  const done = Eventdata.filter((e) => isPast(parseISO(e.date)));

  return (
    <section className="lg:py-24 py-14 dark:bg-dark">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Kalender Kegiatan
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-midnight_text dark:text-white mb-4">
            Agenda Mendatang
          </h2>
          <p className="text-muted dark:text-white/60 max-w-xl mx-auto text-base">
            Jadwal kegiatan resmi Pramuka Penegak yang akan berlangsung dalam waktu dekat. 
            Tandai kalendermu dan pastikan kamu hadir!
          </p>
        </div>

        {upcoming.length > 0 ? (
          <>
            {/* Upcoming Timeline */}
            <div className="relative mb-20">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border dark:bg-dark_border hidden md:block" />
              <div className="space-y-8">
                {upcoming.map((event, i) => (
                  <div key={i} className="relative flex md:gap-10 gap-4 items-start group" data-aos="fade-up" data-aos-delay={`${i * 100}`}>
                    {/* Timeline dot */}
                    <div className="hidden md:flex w-12 h-12 rounded-full bg-primary flex-shrink-0 items-center justify-center z-10 shadow-lg shadow-primary/30">
                      <Icon icon="solar:calendar-bold" className="text-white text-lg" />
                    </div>
                    {/* Card */}
                    <Link href={`/kegiatan/${event.slug}`} className="flex-1 bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border overflow-hidden group-hover:border-primary/40 transition-all group-hover:shadow-lg hover:shadow-primary/10">
                      <div className="flex sm:flex-row flex-col">
                        <div className="relative sm:w-48 w-full h-36 sm:h-auto flex-shrink-0 overflow-hidden">
                          <Image
                            src={event.image}
                            alt={event.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {/* Date overlay */}
                          <div className="absolute top-3 left-3 bg-primary text-white rounded-lg px-2 py-1 text-center shadow-md">
                            <span className="block text-xs font-medium leading-tight">
                              {format(parseISO(event.date), "MMM", { locale: id })}
                            </span>
                            <span className="block text-xl font-black leading-none">
                              {format(parseISO(event.date), "dd")}
                            </span>
                          </div>
                        </div>
                        <div className="p-5 flex-1">
                          <div className="flex flex-wrap gap-2 mb-2">
                            <span className="px-2 py-0.5 bg-green-500/10 text-green-600 dark:text-green-400 text-xs rounded-full font-medium border border-green-500/20">
                              <Icon icon="solar:calendar-bold" className="inline mr-1" />
                              Akan Datang
                            </span>
                            <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full font-medium border border-primary/20">
                              {event.category}
                            </span>
                          </div>
                          <h3 className="font-bold text-midnight_text dark:text-white text-base md:text-lg mb-2 group-hover:text-primary transition-colors leading-snug">
                            {event.title}
                          </h3>
                          <p className="text-muted dark:text-white/50 text-sm mb-3 line-clamp-2">{event.detail}</p>
                          <div className="flex flex-wrap gap-4 text-xs text-muted dark:text-white/40">
                            <span className="flex items-center gap-1.5">
                              <Icon icon="solar:map-point-bold" className="text-primary" />
                              {event.location}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Icon icon="solar:clock-circle-bold" className="text-primary" />
                              {event.duration}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Icon icon="solar:users-group-two-rounded-bold" className="text-primary" />
                              {event.entrants}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-20 text-muted dark:text-white/40">
            <Icon icon="solar:calendar-bold" className="text-5xl mb-4 mx-auto block" />
            <p className="text-lg font-medium">Belum ada agenda mendatang.</p>
            <p className="text-sm mt-2">Pantau terus halaman ini untuk update kegiatan terbaru!</p>
          </div>
        )}

        {/* Already Done section */}
        {done.length > 0 && (
          <>
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-1 h-px bg-border dark:bg-dark_border" />
              <span className="text-sm font-semibold text-muted dark:text-white/40 px-3">Kegiatan Selesai</span>
              <div className="flex-1 h-px bg-border dark:bg-dark_border" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {done.map((event, i) => (
                <Link key={i} href={`/kegiatan/${event.slug}`} className="group bg-white dark:bg-dark_card rounded-2xl border border-border dark:border-dark_border overflow-hidden hover:border-muted/40 transition-all">
                  <div className="relative h-40 overflow-hidden">
                    <Image src={event.image} alt={event.title} fill className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" />
                    <div className="absolute inset-0 bg-black/20" />
                    <span className="absolute top-3 left-3 bg-gray-600 text-white text-xs px-2.5 py-1 rounded-full font-medium">
                      <Icon icon="solar:check-circle-bold" className="inline mr-1" />Selesai
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-muted dark:text-white/40 mb-1 flex items-center gap-1">
                      <Icon icon="solar:calendar-linear" />
                      {format(parseISO(event.date), "d MMMM yyyy", { locale: id })}
                    </p>
                    <h4 className="font-semibold text-midnight_text dark:text-white text-sm leading-snug group-hover:text-primary transition-colors">
                      {event.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl p-10">
          <Icon icon="solar:bell-bold" className="text-primary text-4xl mb-4 mx-auto block" />
          <h3 className="text-xl font-bold text-midnight_text dark:text-white mb-2">Jangan Sampai Ketinggalan!</h3>
          <p className="text-muted dark:text-white/60 mb-6 max-w-md mx-auto text-sm">
            Daftarkan diri sebagai anggota untuk mendapatkan notifikasi kegiatan terbaru langsung ke inbox kamu.
          </p>
          <Link href="/daftar" className="inline-flex items-center gap-2 bg-primary hover:bg-darkprimary text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors">
            Daftar Sekarang <Icon icon="solar:arrow-right-linear" />
          </Link>
        </div>
      </div>
    </section>
  );
}
