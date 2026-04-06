import { Eventdata } from "@/app/api/data";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { format, parseISO } from "date-fns";

const FutureEvents = () => {
  return (
    <section className="lg:py-28 py-16 bg-white dark:bg-dark">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6" data-aos="fade-up">
          <div>
            <span className="inline-block text-secondary font-semibold text-sm tracking-[0.2em] uppercase mb-3 bg-secondary/10 px-4 py-1.5 rounded-full">
              Jadwal Kegiatan
            </span>
            <h2 className="text-4xl font-bold text-midnight_text dark:text-white mt-3">
              Kegiatan Unggulan
            </h2>
            <p className="text-muted dark:text-white/60 text-base mt-3 max-w-lg">
              Jadilah bagian dari kegiatan seru, edukatif, dan penuh petualangan bersama Gerakan Pramuka.
            </p>
          </div>
          <Link
            href="/kegiatan/agenda"
            className="hidden md:flex items-center gap-2 text-secondary font-semibold hover:gap-4 transition-all duration-300 whitespace-nowrap underline decoration-secondary decoration-2 underline-offset-4"
          >
            Lihat Semua Kegiatan
            <Icon icon="solar:arrow-right-linear" />
          </Link>
        </div>

        {/* Events Grid */}
        <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
          {Eventdata.slice(0, 3).map((item, index) => (
            <Link
              key={index}
              href={`/kegiatan/agenda`}
              className="group bg-gray-50 dark:bg-dark_accent rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-border dark:border-dark_border hover:-translate-y-1 flex flex-col"
              data-aos="fade-up"
              data-aos-delay={`${index * 200}`}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-56">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Date Badge */}
                <div className="absolute top-4 left-4 bg-white/95 dark:bg-dark/90 backdrop-blur-sm rounded-xl px-3 py-2 text-center shadow-lg">
                  <span className="block text-xs font-semibold text-secondary uppercase tracking-wide">
                    {format(parseISO(item.date), "MMM")}
                  </span>
                  <span className="block text-2xl font-black text-midnight_text dark:text-white leading-none">
                    {format(parseISO(item.date), "dd")}
                  </span>
                </div>
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h4 className="text-lg font-bold text-midnight_text dark:text-white mb-3 group-hover:text-secondary transition-colors leading-snug">
                  {item.title}
                </h4>
                <p className="text-muted dark:text-white/60 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                  {item.text}
                </p>
                <span className="inline-flex items-center gap-2 text-secondary font-semibold text-sm group-hover:gap-4 transition-all duration-300 mt-auto pt-4 border-t border-border dark:border-dark_border">
                  Selengkapnya
                  <Icon icon="solar:arrow-right-linear" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/kegiatan/agenda"
            className="inline-flex items-center gap-2 bg-secondary text-white px-8 py-3.5 rounded-full font-semibold hover:bg-secondary/90 transition-all"
          >
            Lihat Semua Kegiatan
            <Icon icon="solar:arrow-right-linear" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FutureEvents;
