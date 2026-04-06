import { Icon } from "@iconify/react";

export const CaraPendaftaran = () => {
    const steps = [
        {
            step: "01",
            title: "Buat Akun",
            desc: "Daftar akun menggunakan email aktif atau akun Google melalui halaman Sign Up. Akun baru otomatis mendapat role USER.",
            icon: "solar:user-bold",
            color: "bg-blue-50 border-blue-200 dark:bg-blue-950/30 dark:border-blue-800"
        },
        {
            step: "02",
            title: "Isi Form Pendaftaran",
            desc: "Kunjungi halaman /daftar dan isi form pendaftaran 7 langkah secara lengkap dan jujur.",
            icon: "solar:document-add-bold",
            color: "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800"
        },
        {
            step: "03",
            title: "Upload Berkas",
            desc: "Upload foto diri, kartu pelajar, dan surat izin orang tua pada Step 7 form pendaftaran.",
            icon: "solar:clip-circle-bold",
            color: "bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-800"
        },
        {
            step: "04",
            title: "Review & Submit",
            desc: "Periksa kembali semua data pada halaman review, lalu klik tombol Submit untuk mengirim pendaftaran.",
            icon: "solar:check-circle-bold",
            color: "bg-violet-50 border-violet-200 dark:bg-violet-950/30 dark:border-violet-800"
        },
        {
            step: "05",
            title: "Tunggu Verifikasi",
            desc: "Data akan diverifikasi oleh admin dalam 1-3 hari kerja. Status pendaftaran dapat dicek di Dashboard Anggota.",
            icon: "solar:hourglass-bold",
            color: "bg-orange-50 border-orange-200 dark:bg-orange-950/30 dark:border-orange-800"
        },
        {
            step: "06",
            title: "Resmi Menjadi Anggota",
            desc: "Setelah admin menyetujui, Anda resmi menjadi Anggota Pramuka Penegak dan dapat mengakses seluruh fitur.",
            icon: "solar:confetti-bold",
            color: "bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-800"
        },
    ]

    const formSteps = [
        { num: 1, label: "Data Diri", fields: "Nama, NIS, TTL, jenis kelamin, agama, alamat, HP, email" },
        { num: 2, label: "Data Pendidikan", fields: "Sekolah, kelas, jurusan, tahun masuk" },
        { num: 3, label: "Data Kepramukaan", fields: "Gudep, ambalan, tingkatan, riwayat, prestasi" },
        { num: 4, label: "Minat & Bakat", fields: "Minat kegiatan, keahlian khusus, alasan bergabung" },
        { num: 5, label: "Data Orang Tua", fields: "Nama ayah/ibu, HP ortu, pekerjaan, alamat" },
        { num: 6, label: "Data Kesehatan", fields: "Golongan darah, riwayat penyakit, alergi" },
        { num: 7, label: "Upload Berkas", fields: "Foto diri, kartu pelajar, surat izin orang tua" },
    ]

    return (
        <div id="pendaftaran" className="pb-10 md:scroll-m-[180px] scroll-m-28">
            <h3 className="text-black text-2xl font-semibold mt-10 mb-2 dark:text-white">
                <Icon icon="solar:document-add-bold" className="text-primary inline mr-2" />
                Cara Pendaftaran
            </h3>
            <p className="text-sm text-midnight_text dark:text-white/60 mb-6">
                Ikuti 6 langkah mudah berikut untuk mendaftar sebagai anggota Pramuka Penegak.
            </p>

            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {steps.map((s) => (
                    <div key={s.step} className={`p-5 rounded-xl border ${s.color} flex gap-4`}>
                        <div className="flex-shrink-0">
                            <div className="w-10 h-10 rounded-full bg-white dark:bg-dark flex items-center justify-center text-lg shadow-sm border border-border dark:border-dark_border font-bold text-midnight_text dark:text-white text-xs">
                                {s.step}
                            </div>
                        </div>
                        <div>
                            <div className="text-xl mb-1 text-primary"><Icon icon={s.icon} /></div>
                            <h6 className="font-semibold text-sm text-midnight_text dark:text-white mb-1">{s.title}</h6>
                            <p className="text-xs text-midnight_text dark:text-white/60 leading-relaxed">{s.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Form 7 Steps Detail */}
            <h4 className="font-semibold text-lg text-midnight_text dark:text-white mb-4">
                <Icon icon="solar:clipboard-list-bold" className="text-primary inline mr-2" />
                Detail Form Pendaftaran (7 Langkah)
            </h4>
            <div className="rounded-xl border border-border dark:border-dark_border overflow-hidden">
                {formSteps.map((f, i) => (
                    <div key={f.num} className={`flex gap-4 p-4 ${i % 2 === 0 ? "bg-grey dark:bg-darkmode" : "bg-white dark:bg-dark"} ${i !== formSteps.length - 1 ? "border-b border-border dark:border-dark_border" : ""}`}>
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                            {f.num}
                        </div>
                        <div>
                            <h6 className="font-semibold text-sm text-midnight_text dark:text-white">{f.label}</h6>
                            <p className="text-xs text-muted dark:text-white/50 mt-0.5">{f.fields}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* CTA */}
            <div className="mt-6 p-5 rounded-xl border border-primary/40 bg-primary/5 dark:bg-primary/10 flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h6 className="font-semibold text-midnight_text dark:text-white text-sm">Siap untuk mendaftar?</h6>
                    <p className="text-xs text-muted dark:text-white/50">Buka halaman pendaftaran dan mulai isi formulir sekarang.</p>
                </div>
                <a
                    href="/daftar"
                    className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-darkprimary transition-colors whitespace-nowrap"
                >
                    Daftar Sekarang →
                </a>
            </div>
        </div>
    )
}
