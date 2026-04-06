import Link from "next/link";
import { Icon } from "@iconify/react";

interface Props {
  namaLengkap: string;
}

export default function SuccessStep({ namaLengkap }: Props) {
  return (
    <section className="lg:py-24 py-16 dark:bg-dark px-4">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) flex flex-col items-center text-center">
        {/* Animated checkmark */}
        <div className="w-28 h-28 rounded-full bg-primary/10 border-4 border-primary flex items-center justify-center mb-8 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-14 h-14 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-midnight_text dark:text-white mb-3">
          Pendaftaran Berhasil!
        </h1>
        <p className="text-lg text-muted dark:text-white/60 mb-2">
          Halo, <span className="font-semibold text-midnight_text dark:text-white">{namaLengkap || "Calon Anggota"}</span>!
        </p>
        <p className="text-base text-muted dark:text-white/60 max-w-lg mb-10">
          Formulir pendaftaran kamu telah berhasil dikirim. Data kamu sedang dalam proses verifikasi oleh admin.
          Pantau status pendaftaran kamu melalui Dashboard Anggota.
        </p>

        {/* Status Flow */}
        <div className="flex items-center gap-0 mb-10 flex-wrap justify-center">
          {[
            { icon: "solar:document-add-bold", label: "Dikirim", active: true },
            { icon: "solar:hourglass-bold", label: "Menunggu Verifikasi", active: false },
            { icon: "solar:check-circle-bold", label: "Disetujui → Aktif", active: false },
          ].map((s, i) => (
            <div key={i} className="flex items-center">
              <div className={`flex flex-col items-center px-4 py-3 rounded-xl ${s.active ? "bg-primary/10 border border-primary/30" : "bg-grey dark:bg-darkmode border border-border dark:border-dark_border"}`}>
                <span className="text-xl mb-1 text-primary"><Icon icon={s.icon} /></span>
                <span className={`text-xs font-medium ${s.active ? "text-primary" : "text-muted dark:text-white/50"}`}>{s.label}</span>
              </div>
              {i < 2 && <span className="text-muted dark:text-white/30 px-2">→</span>}
            </div>
          ))}
        </div>

        {/* Info box */}
        <div className="p-5 rounded-xl border border-border dark:border-dark_border bg-grey dark:bg-darkmode max-w-lg text-left mb-10">
          <h5 className="font-semibold text-sm text-midnight_text dark:text-white mb-3"><Icon icon="solar:pin-bold" className="inline text-primary mr-1" />Langkah Selanjutnya:</h5>
          <ul className="space-y-2">
            {[
              "Admin akan memverifikasi data dalam 1–3 hari kerja",
              "Pantau status di Dashboard Anggota setelah login",
              "Jika disetujui, kamu akan mendapat akses penuh sebagai anggota aktif",
              "Jika ada masalah, hubungi kami via WhatsApp di halaman Kontak",
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-xs text-midnight_text dark:text-white/60">
                <span className="text-primary flex-shrink-0">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-4 flex-wrap justify-center">
          <Link
            href="/"
            className="px-6 py-3 rounded-lg border border-border dark:border-dark_border text-midnight_text dark:text-white text-sm font-medium hover:bg-grey dark:hover:bg-dark transition-colors"
          >
            ← Kembali ke Beranda
          </Link>
          <Link
            href="/kontak"
            className="px-6 py-3 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-darkprimary transition-colors"
          >
            Hubungi Admin →
          </Link>
        </div>
      </div>
    </section>
  );
}
