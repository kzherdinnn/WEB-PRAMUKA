"use client"
import { useState } from "react"
import { Icon } from "@iconify/react"

export const TriSatya = () => {
    const [showLyrics, setShowLyrics] = useState({ mars: false, hymne: false })

    const triSatya = [
        "Demi kehormatanku aku berjanji akan bersungguh-sungguh:",
        "Menjalankan kewajibanku terhadap Tuhan, Negara Kesatuan Republik Indonesia dan mengamalkan Pancasila.",
        "Menolong sesama hidup dan mempersiapkan diri membangun masyarakat.",
        "Menepati Dasa Darma.",
    ]

    const dasaDarma = [
        { num: 1, darma: "Takwa kepada Tuhan Yang Maha Esa" },
        { num: 2, darma: "Cinta alam dan kasih sayang sesama manusia" },
        { num: 3, darma: "Patriot yang sopan dan kesatria" },
        { num: 4, darma: "Patuh dan suka bermusyawarah" },
        { num: 5, darma: "Rela menolong dan tabah" },
        { num: 6, darma: "Rajin, terampil, dan gembira" },
        { num: 7, darma: "Hemat, cermat, dan bersahaja" },
        { num: 8, darma: "Disiplin, berani, dan setia" },
        { num: 9, darma: "Bertanggung jawab dan dapat dipercaya" },
        { num: 10, darma: "Suci dalam pikiran, perkataan, dan perbuatan" },
    ]

    const marsLyrics = `Kami Pramuka Indonesia
Manusia Pancasila
Satyaku kudarmakan
Darmaku kubaktikan
Agar jaya Indonesia
Indonesia tanah airku
Kami jadi pandumu`

    const hymneLyrics = `Syukur kepada-Mu Tuhan
Yang telah memberikan
Pramuka yang setia
Kepada nusa bangsa
Dengan Dasa Darma-Mu
Kami mengabdi selalu
Demi Indonesia jaya
Selamanya`

    return (
        <div id="trisatya" className="pb-10 md:scroll-m-[180px] scroll-m-28">
            <h3 className="text-black text-2xl font-semibold mt-10 mb-2 dark:text-white">
                <Icon icon="solar:diploma-bold" className="text-primary inline mr-2" />
                Tri Satya & Dasa Darma Pramuka
            </h3>
            <p className="text-sm text-midnight_text dark:text-white/60 mb-6">
                Tri Satya dan Dasa Darma adalah janji dan ketentuan moral yang menjadi landasan setiap anggota Pramuka.
            </p>

            {/* Tri Satya */}
            <div className="mb-6">
                <h4 className="font-semibold text-lg text-midnight_text dark:text-white mb-3"><Icon icon="solar:handshake-bold" className="text-primary inline mr-2" />Tri Satya</h4>
                <div className="p-5 rounded-xl border border-border dark:border-dark_border bg-grey dark:bg-darkmode">
                    <p className="text-xs text-muted dark:text-white/50 mb-3 italic">Diucapkan dalam setiap upacara pelantikan:</p>
                    {triSatya.map((line, i) => (
                        <p key={i} className={`text-sm text-midnight_text dark:text-white leading-relaxed ${i === 0 ? "font-semibold mb-2" : "mb-1 pl-4"}`}>
                            {i > 0 && <span className="text-primary mr-2">→</span>}
                            {line}
                        </p>
                    ))}
                </div>
            </div>

            {/* Dasa Darma */}
            <div className="mb-6">
                <h4 className="font-semibold text-lg text-midnight_text dark:text-white mb-3"><Icon icon="solar:scale-bold" className="text-primary inline mr-2" />Dasa Darma Pramuka</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {dasaDarma.map((d) => (
                        <div key={d.num} className="flex gap-3 items-center p-3.5 rounded-xl border border-border dark:border-dark_border hover:border-primary/50 hover:bg-primary/3 dark:hover:bg-primary/10 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {d.num}
                            </div>
                            <p className="text-sm text-midnight_text dark:text-white">{d.darma}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Mars & Hymne */}
            <div>
                <h4 className="font-semibold text-lg text-midnight_text dark:text-white mb-3"><Icon icon="solar:music-notes-bold" className="text-primary inline mr-2" />Mars & Hymne Pramuka</h4>

                {/* Mars */}
                <div className="mb-3 rounded-xl border border-border dark:border-dark_border overflow-hidden">
                    <button
                        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-grey dark:hover:bg-darkmode transition-colors"
                        onClick={() => setShowLyrics(prev => ({ ...prev, mars: !prev.mars }))}
                    >
                        <span className="font-semibold text-sm text-midnight_text dark:text-white"><Icon icon="solar:music-note-2-bold" className="text-primary inline mr-1" />Mars Pramuka</span>
                        <span className="text-muted dark:text-white/50 text-lg transition-transform duration-200" style={{ transform: showLyrics.mars ? "rotate(180deg)" : "rotate(0deg)" }}>
                            ▼
                        </span>
                    </button>
                    {showLyrics.mars && (
                        <div className="px-5 pb-5 pt-0 bg-grey dark:bg-darkmode">
                            <pre className="text-sm text-midnight_text dark:text-white/70 font-sans leading-relaxed whitespace-pre-wrap">{marsLyrics}</pre>
                        </div>
                    )}
                </div>

                {/* Hymne */}
                <div className="rounded-xl border border-border dark:border-dark_border overflow-hidden">
                    <button
                        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-grey dark:hover:bg-darkmode transition-colors"
                        onClick={() => setShowLyrics(prev => ({ ...prev, hymne: !prev.hymne }))}
                    >
                        <span className="font-semibold text-sm text-midnight_text dark:text-white"><Icon icon="solar:music-note-3-bold" className="text-primary inline mr-1" />Hymne Pramuka</span>
                        <span className="text-muted dark:text-white/50 text-lg transition-transform duration-200" style={{ transform: showLyrics.hymne ? "rotate(180deg)" : "rotate(0deg)" }}>
                            ▼
                        </span>
                    </button>
                    {showLyrics.hymne && (
                        <div className="px-5 pb-5 pt-0 bg-grey dark:bg-darkmode">
                            <pre className="text-sm text-midnight_text dark:text-white/70 font-sans leading-relaxed whitespace-pre-wrap">{hymneLyrics}</pre>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
