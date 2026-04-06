import { Icon } from "@iconify/react";

export const TingkatanPenegak = () => {
    const tingkatan = [
        {
            level: "Penegak Bantara",
            icon: "solar:medal-ribbon-bold",
            color: "border-amber-300 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-700",
            badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
            desc: "Tingkatan pertama dalam Pramuka Penegak. Anggota yang baru saja naik dari Pramuka Penggalang atau baru bergabung di usia Penegak.",
            syarat: [
                "Sudah menyelesaikan tingkat Pramuka Penggalang Terap, atau",
                "Berusia minimal 16 tahun",
                "Hafal dan memahami Tri Satya serta Dasa Darma",
                "Lulus SKU (Syarat Kecakapan Umum) Penegak Bantara",
                "Mengikuti kegiatan minimal 1 semester aktif",
            ]
        },
        {
            level: "Penegak Laksana",
            icon: "solar:medal-ribbons-star-bold",
            color: "border-emerald-300 bg-emerald-50 dark:bg-emerald-950/20 dark:border-emerald-700",
            badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
            desc: "Tingkatan tertinggi dalam Pramuka Penegak. Anggota yang telah membuktikan kepemimpinan dan pengabdian yang lebih matang.",
            syarat: [
                "Telah memiliki Tanda Kecakapan Penegak Bantara",
                "Lulus SKU (Syarat Kecakapan Umum) Penegak Laksana",
                "Aktif membantu kegiatan dan pengembangan ambalan",
                "Memiliki minimal 1 TKK (Tanda Kecakapan Khusus) Madya",
                "Mengikuti Perkemahan Wirakarya atau Raimuna",
            ]
        },
    ]

    const struktur = [
        { jabatan: "Pradana", desc: "Pimpinan/Ketua Ambalan (setara ketua OSIS)" },
        { jabatan: "Wakil Pradana", desc: "Membantu Pradana dalam menjalankan tugas" },
        { jabatan: "Kerani", desc: "Sekretaris — mencatat dan mengelola surat-menyurat" },
        { jabatan: "Hartaka", desc: "Bendahara — mengelola keuangan ambalan" },
        { jabatan: "Seksi Kegiatan", desc: "Merencanakan dan mengkoordinasi kegiatan" },
        { jabatan: "Seksi Humas", desc: "Mengelola hubungan luar dan dokumentasi" },
        { jabatan: "Seksi Perlengkapan", desc: "Mengelola inventaris dan perlengkapan" },
        { jabatan: "Anggota", desc: "Anggota aktif Pramuka Penegak" },
    ]

    return (
        <div id="tingkatan" className="pb-10 md:scroll-m-[180px] scroll-m-28">
            <h3 className="text-black text-2xl font-semibold mt-10 mb-2 dark:text-white">
                <Icon icon="solar:medal-ribbons-star-bold" className="text-primary inline mr-2" />
                Tingkatan Pramuka Penegak
            </h3>
            <p className="text-sm text-midnight_text dark:text-white/60 mb-6">
                Pramuka Penegak memiliki 2 tingkatan kecakapan yang dicapai melalui pembinaan dan pengujian SKU.
            </p>

            {/* Tingkatan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                {tingkatan.map((t) => (
                    <div key={t.level} className={`p-5 rounded-xl border-2 ${t.color}`}>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl"><Icon icon={t.icon} /></span>
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${t.badge}`}>{t.level}</span>
                        </div>
                        <p className="text-xs text-midnight_text dark:text-white/60 leading-relaxed mb-3">{t.desc}</p>
                        <h6 className="text-xs font-bold text-midnight_text dark:text-white mb-2 uppercase tracking-wide">Syarat Pencapaian:</h6>
                        <ul className="flex flex-col gap-1.5">
                            {t.syarat.map((s, i) => (
                                <li key={i} className="flex gap-2 text-xs text-midnight_text dark:text-white/60">
                                    <span className="text-primary flex-shrink-0">✓</span>
                                    <span>{s}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Struktur Organisasi */}
            <h4 className="font-semibold text-lg text-midnight_text dark:text-white mb-4">
                <Icon icon="solar:buildings-bold" className="text-primary inline mr-2" />
                Struktur Organisasi Ambalan
            </h4>
            <div className="rounded-xl border border-border dark:border-dark_border overflow-hidden">
                <div className="grid grid-cols-3 bg-grey dark:bg-darkmode px-4 py-2.5 text-xs font-bold text-midnight_text dark:text-white uppercase tracking-wide border-b border-border dark:border-dark_border">
                    <span>Jabatan</span>
                    <span className="col-span-2">Tugas & Fungsi</span>
                </div>
                {struktur.map((s, i) => (
                    <div
                        key={s.jabatan}
                        className={`grid grid-cols-3 px-4 py-3 ${i !== struktur.length - 1 ? "border-b border-border dark:border-dark_border" : ""} ${i % 2 === 0 ? "" : "bg-grey/50 dark:bg-darkmode/50"}`}
                    >
                        <span className="text-xs font-semibold text-midnight_text dark:text-white pr-2">{s.jabatan}</span>
                        <span className="text-xs text-muted dark:text-white/50 col-span-2">{s.desc}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
