import Link from "next/link";
import { Icon } from "@iconify/react";

const SosialMedia = () => {
    const sosmed = [
        { name: "Instagram", handle: "@pramuka.penegak", url: "https://instagram.com", icon: "mdi:instagram", color: "bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400" },
        { name: "YouTube", handle: "Pramuka Channel", url: "https://youtube.com", icon: "mdi:youtube", color: "bg-red-600" },
        { name: "Facebook", handle: "Pramuka Indonesia", url: "https://facebook.com", icon: "ri:facebook-fill", color: "bg-blue-600" },
        { name: "TikTok", handle: "@pramukaid", url: "https://tiktok.com", icon: "ic:baseline-tiktok", color: "bg-black dark:bg-gray-800" },
    ];

    return (
        <section className="dark:bg-dark pb-24">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-midnight_text dark:text-white mb-3">Ikuti Kami di Media Sosial</h2>
                    <p className="text-muted dark:text-white/60 text-lg">Dapatkan update kegiatan dan informasi terbaru langsung dari akun resmi kami.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {sosmed.map((item, i) => (
                        <Link key={i} href={item.url} target="_blank" className="group flex flex-col items-center gap-4 p-8 rounded-2xl border border-border dark:border-dark_border hover:border-transparent hover:shadow-2xl transition-all hover:-translate-y-2 bg-white dark:bg-darkmode">
                            <div className={`${item.color} w-16 h-16 flex items-center justify-center rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform`}>
                                <Icon icon={item.icon} className="text-3xl" />
                            </div>
                            <div className="text-center">
                                <p className="font-bold text-midnight_text dark:text-white">{item.name}</p>
                                <p className="text-sm text-muted dark:text-white/50">{item.handle}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SosialMedia;
