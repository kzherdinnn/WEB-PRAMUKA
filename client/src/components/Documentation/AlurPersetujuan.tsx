import { Icon } from "@iconify/react";

export const AlurPersetujuan = () => {
    const flows = [
        {
            status: "PENDING",
            icon: "solar:hourglass-bold",
            color: "text-amber-600 bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-700",
            badgeColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
            title: "Menunggu Verifikasi",
            desc: "Formulir berhasil dikirim. Admin akan memverifikasi data Anda dalam 1–3 hari kerja. Pantau status di Dashboard Anggota."
        },
        {
            status: "ACTIVE",
            icon: "solar:check-circle-bold",
            color: "text-emerald-600 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-700",
            badgeColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
            title: "Disetujui — Resmi Anggota",
            desc: "Selamat! Admin telah menyetujui pendaftaran Anda. Role berubah dari USER → ANGGOTA. Anda kini dapat mengakses Dashboard Anggota."
        },
        {
            status: "REJECTED",
            icon: "solar:close-circle-bold",
            color: "text-red-600 bg-red-50 border-red-200 dark:bg-red-950/30 dark:border-red-700",
            badgeColor: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
            title: "Ditolak",
            desc: "Pendaftaran ditolak. Biasanya karena data tidak lengkap/valid. Hubungi admin melalui WhatsApp atau halaman Kontak untuk informasi lebih lanjut."
        },
    ]

    const roleInfo = [
        { role: "USER", icon: "solar:user-bold", desc: "Akun baru (belum daftar anggota)", access: "Halaman publik, komentar, bookmark berita", badge: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300" },
        { role: "ANGGOTA", icon: "solar:shield-user-bold", desc: "Sudah disetujui admin", access: "Semua hak USER + Dashboard Anggota", badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400" },
        { role: "ADMIN", icon: "solar:lock-keyhole-bold", desc: "Pengurus/pembina gudep", access: "Semua hak + Dashboard Admin (kelola seluruh website)", badge: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-400" },
    ]

    return (
        <div id="alur" className="pb-10 md:scroll-m-[180px] scroll-m-28">
            <h3 className="text-black text-2xl font-semibold mt-10 mb-2 dark:text-white">
                <Icon icon="solar:checklist-minimalistic-bold" className="text-primary inline mr-2" />
                Alur Persetujuan Keanggotaan
            </h3>
            <p className="text-sm text-midnight_text dark:text-white/60 mb-6">
                Setelah mengisi formulir, pendaftaran akan diproses oleh admin. Berikut kemungkinan status yang akan Anda terima.
            </p>

            {/* Status Cards */}
            <div className="flex flex-col gap-4 mb-8">
                {flows.map((f) => (
                    <div key={f.status} className={`p-5 rounded-xl border ${f.color} flex gap-4 items-start`}>
                        <div className="text-2xl flex-shrink-0 mt-0.5"><Icon icon={f.icon} /></div>
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <h6 className="font-semibold text-sm text-midnight_text dark:text-white">{f.title}</h6>
                                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${f.badgeColor}`}>{f.status}</span>
                            </div>
                            <p className="text-xs text-midnight_text dark:text-white/60 leading-relaxed">{f.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Role Table */}
            <h4 className="font-semibold text-lg text-midnight_text dark:text-white mb-4">
                <Icon icon="solar:key-bold" className="text-primary inline mr-2" />
                Sistem Role & Hak Akses
            </h4>
            <div className="rounded-xl border border-border dark:border-dark_border overflow-hidden">
                <div className="grid grid-cols-4 gap-0 bg-grey dark:bg-darkmode px-4 py-2.5 text-xs font-bold text-midnight_text dark:text-white uppercase tracking-wide border-b border-border dark:border-dark_border">
                    <span>Role</span>
                    <span>Kondisi</span>
                    <span className="col-span-2">Hak Akses</span>
                </div>
                {roleInfo.map((r, i) => (
                    <div key={r.role} className={`grid grid-cols-4 gap-0 px-4 py-3.5 ${i !== roleInfo.length - 1 ? "border-b border-border dark:border-dark_border" : ""} items-start`}>
                        <div className="flex items-center gap-1.5">
                            <span><Icon icon={r.icon} className="inline text-base" /></span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${r.badge}`}>{r.role}</span>
                        </div>
                        <p className="text-xs text-midnight_text dark:text-white/60 pr-2">{r.desc}</p>
                        <p className="text-xs text-midnight_text dark:text-white/60 col-span-2">{r.access}</p>
                    </div>
                ))}
            </div>

            <div className="mt-5 p-4 rounded-xl border border-border dark:border-dark_border bg-grey dark:bg-darkmode">
                <p className="text-xs text-midnight_text dark:text-white/60 leading-relaxed">
                    <span className="font-semibold dark:text-white"><Icon icon="solar:pin-bold" className="inline text-primary mr-1" />Catatan:</span> Role diberikan oleh Admin setelah verifikasi data pendaftaran.
                    Jika ada kendala atau pertanyaan terkait status keanggotaan, silakan hubungi admin melalui halaman{" "}
                    <a href="/kontak" className="text-primary font-semibold hover:underline">Kontak</a>.
                </p>
            </div>
        </div>
    )
}
