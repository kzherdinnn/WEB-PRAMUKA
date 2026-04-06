"use client"
import { useState } from "react"
import { DocNavigation } from "./DocNavigation"
import { Icon } from "@iconify/react"

export const Pengantar = () => {
    const [docNavbarOpen, setDocNavbarOpen] = useState(false)

    const highlights = [
        { icon: "solar:tent-bold", label: "Pramuka Penegak", desc: "Organisasi kepramukaan tingkat SMA/SMK" },
        { icon: "solar:users-group-rounded-bold", label: "Anggota Aktif", desc: "Bergabung dalam wadah pembinaan karakter" },
        { icon: "solar:target-bold", label: "Kegiatan Rutin", desc: "Latihan mingguan & kegiatan nasional" },
        { icon: "solar:card-2-bold", label: "Kartu Digital", desc: "Kartu anggota digital dengan QR Code" },
    ]

    return (
        <>
            <div id="pengantar" className="md:scroll-m-[180px] scroll-m-28">

                {docNavbarOpen && (
                    <div className="fixed top-0 left-0 w-full h-full bg-black/50 z-40" onClick={() => setDocNavbarOpen(false)} />
                )}

                <div className="flex items-center justify-between">
                    <h3 className="text-black text-2xl mt-4 font-semibold mb-2 dark:text-white flex items-center gap-3">
                        <Icon icon="solar:tent-bold" className="text-primary" />
                        Pengantar Panduan Pramuka
                    </h3>
                    <button onClick={() => setDocNavbarOpen(true)} className="p-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-3xl lg:hidden block dark:text-white">
                            <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    </button>
                </div>

                <p className="text-base font-medium text-midnight_text dark:text-white/60 mb-6">
                    Selamat datang di Panduan Resmi Website Pramuka Penegak. Halaman ini berisi informasi lengkap
                    tentang cara bergabung, hak dan kewajiban anggota, serta nilai-nilai dasar kepramukaan.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {highlights.map((item, i) => (
                        <div key={i} className="p-4 rounded-xl border border-border dark:border-dark_border bg-grey dark:bg-darkmode text-center hover:border-primary/50 transition-colors">
                            <div className="text-3xl mb-2 text-primary"><Icon icon={item.icon} /></div>
                            <h6 className="font-semibold text-sm text-midnight_text dark:text-white mb-1">{item.label}</h6>
                            <p className="text-xs text-muted dark:text-white/50">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="p-5 rounded-xl border border-primary/30 bg-primary/5 dark:bg-primary/10">
                    <h5 className="font-semibold text-base text-midnight_text dark:text-white mb-2 flex items-center gap-2">
                        <Icon icon="solar:pin-bold" className="text-primary" /> Tentang Panduan Ini
                    </h5>
                    <p className="text-sm text-midnight_text dark:text-white/60 leading-relaxed">
                        Panduan ini ditujukan bagi calon anggota yang ingin bergabung, anggota aktif yang ingin memahami hak & kewajiban,
                        serta masyarakat yang ingin mengenal lebih dalam organisasi Pramuka Penegak kami.
                        Bacalah setiap bagian dengan seksama sebelum mendaftar.
                    </p>
                </div>
            </div>

            {/* Mobile Sidebar */}
            <div
                className={`lg:hidden block fixed top-0 right-0 h-full w-full bg-white dark:bg-dark shadow-lg transform transition-transform duration-300 max-w-xs ${docNavbarOpen ? "translate-x-0" : "translate-x-full"} z-50`}
            >
                <div className="flex items-center justify-between p-4">
                    <h2 className="text-lg font-bold text-midnight_text dark:text-white">Menu Panduan</h2>
                    <button onClick={() => setDocNavbarOpen(false)} aria-label="Close mobile menu">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="dark:text-white">
                            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <nav className="px-4">
                    <DocNavigation />
                </nav>
            </div>
        </>
    )
}
