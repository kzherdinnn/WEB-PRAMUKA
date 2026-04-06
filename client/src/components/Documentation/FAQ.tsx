"use client"
import { useState } from "react"
import { Icon } from "@iconify/react"

export const FAQ = () => {
    const [openId, setOpenId] = useState<number | null>(null)

    const faqs = [
        {
            id: 1,
            q: "Apakah saya harus memiliki pengalaman Pramuka sebelumnya untuk mendaftar?",
            a: "Tidak wajib! Kami menerima calon anggota baru tanpa pengalaman Pramuka sebelumnya. Yang terpenting adalah semangat dan keinginan untuk belajar dan berkembang bersama."
        },
        {
            id: 2,
            q: "Berapa lama proses verifikasi pendaftaran?",
            a: "Proses verifikasi biasanya memakan waktu 1–3 hari kerja. Admin akan memeriksa kelengkapan dan kevalidan data yang Anda masukkan. Status dapat dipantau di Dashboard Anggota setelah login."
        },
        {
            id: 3,
            q: "Apakah formulir pendaftaran bisa diisi lebih dari satu sesi?",
            a: "Saat ini form pendaftaran harus diselesaikan dalam satu sesi. Pastikan Anda menyiapkan semua data dan dokumen (foto diri, kartu pelajar, surat izin orang tua) sebelum mulai mengisi formulir."
        },
        {
            id: 4,
            q: "Apa yang terjadi jika pendaftaran saya ditolak?",
            a: "Jika ditolak, Anda dapat menghubungi admin melalui halaman Kontak atau WhatsApp untuk mengetahui alasan penolakan. Biasanya karena data tidak lengkap, dokumen tidak jelas, atau ada data yang tidak valid. Anda dapat mengajukan permohonan pendaftaran ulang setelah memperbaiki masalah tersebut."
        },
        {
            id: 5,
            q: "Bagaimana cara menggunakan QR Code untuk absensi?",
            a: "Setelah menjadi anggota aktif, QR Code Anda tersedia di Dashboard Anggota. Saat ada kegiatan, tunjukkan QR Code dari HP Anda kepada petugas/admin yang bertugas scan. Kehadiran Anda akan otomatis tercatat di sistem."
        },
        {
            id: 6,
            q: "Apakah kartu anggota digital bisa dicetak?",
            a: "Ya! Kartu anggota digital dapat diunduh dalam format gambar (PNG) atau PDF melalui tombol 'Download Kartu' di Dashboard Anggota. Kartu yang dicetak dapat digunakan sebagai identitas fisik anggota."
        },
        {
            id: 7,
            q: "Bagaimana jika lupa password atau tidak bisa login?",
            a: "Gunakan fitur 'Lupa Password' pada halaman Sign In untuk reset password melalui email. Jika masih mengalami kendala, hubungi admin melalui halaman Kontak."
        },
        {
            id: 8,
            q: "Apakah ada biaya untuk keanggotaan?",
            a: "Pendaftaran melalui website ini gratis. Namun mungkin ada iuran keanggotaan yang ditetapkan oleh pengurus ambalan yang pembayarannya dikonfirmasi langsung kepada pembina/pengurus. Informasi lebih lanjut dapat ditanyakan melalui halaman Kontak."
        },
        {
            id: 9,
            q: "Bagaimana cara memperbarui data diri setelah mendaftar?",
            a: "Login ke akun Anda, lalu buka Dashboard Anggota. Di bagian Profil, klik tombol Edit untuk memperbarui data. Perubahan akan diverifikasi oleh admin untuk memastikan keakuratan data keanggotaan."
        },
        {
            id: 10,
            q: "Siapa yang bisa saya hubungi jika butuh bantuan?",
            a: "Anda dapat menghubungi kami melalui halaman Kontak (form pesan atau klik langsung ke WhatsApp), email resmi, atau datang langsung ke sekretariat Pramuka. Lihat detail kontak di halaman Kontak."
        },
    ]

    return (
        <div id="faq" className="pb-10 md:scroll-m-[180px] scroll-m-28">
            <h3 className="text-black text-2xl font-semibold mt-10 mb-2 dark:text-white">
                <Icon icon="solar:question-circle-bold" className="text-primary inline mr-2" />
                Pertanyaan yang Sering Diajukan (FAQ)
            </h3>
            <p className="text-sm text-midnight_text dark:text-white/60 mb-6">
                Temukan jawaban atas pertanyaan umum seputar keanggotaan dan penggunaan website.
            </p>

            <div className="flex flex-col gap-3">
                {faqs.map((faq) => (
                    <div key={faq.id} className="rounded-xl border border-border dark:border-dark_border overflow-hidden">
                        <button
                            className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-grey dark:hover:bg-darkmode transition-colors"
                            onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                        >
                            <span className="font-medium text-sm text-midnight_text dark:text-white pr-4 leading-relaxed">{faq.q}</span>
                            <span
                                className="text-muted dark:text-white/50 text-base flex-shrink-0 transition-transform duration-200"
                                style={{ transform: openId === faq.id ? "rotate(180deg)" : "rotate(0deg)" }}
                            >
                                ▼
                            </span>
                        </button>
                        {openId === faq.id && (
                            <div className="px-5 pb-4 pt-0 bg-grey dark:bg-darkmode border-t border-border dark:border-dark_border">
                                <p className="text-sm text-midnight_text dark:text-white/70 leading-relaxed pt-3">{faq.a}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Still Have Questions */}
            <div className="mt-8 p-5 rounded-xl border border-primary/30 bg-primary/5 dark:bg-primary/10 text-center">
                <h5 className="font-semibold text-base text-midnight_text dark:text-white mb-2">
                    Masih punya pertanyaan?
                </h5>
                <p className="text-sm text-muted dark:text-white/50 mb-4">
                    Jangan ragu untuk menghubungi kami langsung melalui halaman Kontak.
                </p>
                <a
                    href="/kontak"
                    className="inline-block px-6 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-darkprimary transition-colors"
                >
                    Hubungi Kami →
                </a>
            </div>
        </div>
    )
}
