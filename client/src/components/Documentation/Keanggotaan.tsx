import { Icon } from "@iconify/react";

export const Keanggotaan = () => {
    const rights = [
        "Mengikuti seluruh kegiatan Pramuka Penegak yang diselenggarakan",
        "Mendapatkan kartu anggota digital dengan QR Code unik untuk absensi",
        "Mengakses dashboard anggota pribadi",
        "Melihat riwayat kegiatan yang pernah diikuti",
        "Mengunduh kartu anggota digital sebagai gambar/PDF",
        "Memberikan komentar pada artikel berita",
        "Menyimpan artikel berita ke daftar bacaan pribadi (Bookmark)",
    ]

    const duties = [
        "Mengikuti latihan rutin mingguan yang telah dijadwalkan",
        "Menjunjung tinggi nilai-nilai Tri Satya dan Dasa Darma Pramuka",
        "Mengenakan seragam Pramuka yang lengkap dan rapi pada setiap kegiatan resmi",
        "Bersikap sopan, disiplin, dan bertanggung jawab dalam setiap kegiatan",
        "Menjaga nama baik organisasi Pramuka di lingkungan manapun",
        "Melaporkan perubahan data diri ke admin melalui dashboard",
        "Mengabsen kehadiran menggunakan QR Code saat pelaksanaan kegiatan",
    ]

    const features = [
        {
            icon: "solar:card-2-bold",
            title: "Kartu Anggota Digital",
            desc: "Kartu digital berisi foto, nama lengkap, NIS, nama ambalan, dan QR Code unik yang digunakan untuk sistem absensi kegiatan."
        },
        {
            icon: "solar:smartphone-bold",
            title: "QR Code Absensi",
            desc: "QR Code unik per anggota. Ditunjukkan kepada petugas saat pelaksanaan kegiatan untuk mencatat kehadiran secara digital."
        },
        {
            icon: "solar:calendar-bold",
            title: "Riwayat Kegiatan",
            desc: "Pantau semua kegiatan yang pernah Anda ikuti beserta status kehadiran secara rinci melalui dashboard anggota."
        },
        {
            icon: "solar:pen-bold",
            title: "Edit Profil",
            desc: "Perbarui data diri kapan saja melalui dashboard anggota. Perubahan akan melalui verifikasi admin untuk keakuratan data."
        },
    ]

    return (
        <div id="keanggotaan" className="pb-10 md:scroll-m-[180px] scroll-m-28">
            <h3 className="text-black text-2xl font-semibold mt-10 mb-2 dark:text-white">
                <Icon icon="solar:card-2-bold" className="text-primary inline mr-2" />
                Keanggotaan & Hak Akses
            </h3>
            <p className="text-sm text-midnight_text dark:text-white/60 mb-6">
                Sebagai anggota aktif Pramuka Penegak, Anda memiliki hak dan kewajiban yang wajib dipahami dan dijalankan.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Hak */}
                <div className="p-5 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/20">
                    <h5 className="font-semibold text-emerald-700 dark:text-emerald-400 text-base mb-3">
                        <Icon icon="solar:check-circle-bold" className="inline mr-1" /> Hak Anggota
                    </h5>
                    <ul className="flex flex-col gap-2">
                        {rights.map((r, i) => (
                            <li key={i} className="flex gap-2 text-xs text-midnight_text dark:text-white/60 leading-relaxed">
                                <span className="text-emerald-500 flex-shrink-0 mt-0.5">•</span>
                                <span>{r}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Kewajiban */}
                <div className="p-5 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20">
                    <h5 className="font-semibold text-amber-700 dark:text-amber-400 text-base mb-3">
                        <Icon icon="solar:pin-bold" className="inline mr-1" /> Kewajiban Anggota
                    </h5>
                    <ul className="flex flex-col gap-2">
                        {duties.map((d, i) => (
                            <li key={i} className="flex gap-2 text-xs text-midnight_text dark:text-white/60 leading-relaxed">
                                <span className="text-amber-500 flex-shrink-0 mt-0.5">•</span>
                                <span>{d}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Fitur Dashboard Anggota */}
            <h4 className="font-semibold text-lg text-midnight_text dark:text-white mb-4">
                <Icon icon="solar:chart-square-bold" className="text-primary inline mr-2" />
                Fitur Dashboard Anggota
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((f, i) => (
                    <div key={i} className="p-4 rounded-xl border border-border dark:border-dark_border hover:border-primary/50 transition-colors">
                        <div className="text-2xl mb-2 text-primary"><Icon icon={f.icon} /></div>
                        <h6 className="font-semibold text-sm text-midnight_text dark:text-white mb-1">{f.title}</h6>
                        <p className="text-xs text-muted dark:text-white/50 leading-relaxed">{f.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
