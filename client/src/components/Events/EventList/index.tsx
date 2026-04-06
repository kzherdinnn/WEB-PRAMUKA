"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { Eventdata } from "@/app/api/data";
import { format, parseISO, isPast } from "date-fns";

const EventList = () => {
  const [filter, setFilter] = useState<"Semua" | "Akan Datang" | "Selesai">("Semua");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return Eventdata.filter((item) => {
      const done = isPast(parseISO(item.date));
      const matchFilter =
        filter === "Semua" ||
        (filter === "Akan Datang" && !done) ||
        (filter === "Selesai" && done);
      const matchSearch =
        search === "" ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.location.toLowerCase().includes(search.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [filter, search]);

  return (
    <section className="lg:py-28 py-16 dark:bg-dark">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-12 items-center justify-between">
          {/* Tabs */}
          <div className="flex gap-2 bg-grey dark:bg-darkmode p-1 rounded-xl">
            {(["Semua", "Akan Datang", "Selesai"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  filter === tab
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted dark:text-white/50 hover:text-midnight_text dark:hover:text-white"
                }`}
              >
                {tab === "Semua" ? <><Icon icon="solar:folder-bold" className="inline mr-1" /> Semua</> : tab === "Akan Datang" ? <><Icon icon="solar:calendar-bold" className="inline mr-1" /> Akan Datang</> : <><Icon icon="solar:check-circle-bold" className="inline mr-1" /> Selesai</>}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:max-w-xs">
            <Icon
              icon="solar:magnifer-linear"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted dark:text-white/40 text-lg"
            />
            <input
              type="text"
              placeholder="Cari kegiatan atau lokasi..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-border dark:border-dark_border bg-white dark:bg-darkmode text-midnight_text dark:text-white focus:outline-none focus:border-primary transition-colors placeholder:text-muted dark:placeholder:text-white/30 text-sm"
            />
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="text-5xl mb-4 text-muted"><Icon icon="solar:mailbox-bold" /></p>
            <p className="text-xl font-medium text-midnight_text dark:text-white mb-2">Tidak ada kegiatan ditemukan</p>
            <p className="text-muted dark:text-white/50">Coba ubah filter atau kata kunci pencarian.</p>
          </div>
        )}

        {/* Event Grid */}
        <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
          {filtered.map((item, index) => {
            const done = isPast(parseISO(item.date));
            return (
              <Link key={index} href={`/kegiatan/${item.slug}`} className="group" data-aos="fade-up" data-aos-delay={`${index * 100}`}>
                <div className="relative overflow-hidden rounded-2xl mb-4 shadow-lg">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={400}
                    height={260}
                    className="w-full h-60 object-cover group-hover:scale-110 duration-500"
                  />
                  {/* Status Badge */}
                  <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white ${done ? "bg-gray-500" : "bg-green-500"}`}>
                    {done ? <><Icon icon="solar:check-circle-bold" className="inline mr-1" /> Selesai</> : <><Icon icon="solar:calendar-bold" className="inline mr-1" /> Akan Datang</>}
                  </div>
                  {/* Date Badge */}
                  <div className="px-3 py-2 bg-linear-to-r from-primary to-secondary absolute z-1 top-3 right-3 rounded-md text-white text-center">
                    <span className="block text-xs font-medium">{format(parseISO(item.date), "MMM")}</span>
                    <span className="block text-2xl font-black leading-none">{format(parseISO(item.date), "dd")}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-muted dark:text-white/50 text-sm mb-3">
                  <Icon icon="solar:map-point-bold-duotone" className="text-primary" />
                  {item.location}
                </div>

                <h4 className="text-lg font-bold mb-2 text-midnight_text dark:text-white group-hover:text-primary transition-colors leading-snug">
                  {item.title}
                </h4>
                <p className="text-muted dark:text-white/60 text-sm mb-4 line-clamp-2">{item.text}</p>
                <span className="text-primary text-sm font-semibold flex items-center gap-2 hover:gap-4 transition-all">
                  Selengkapnya <Icon icon="solar:arrow-right-linear" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EventList;
