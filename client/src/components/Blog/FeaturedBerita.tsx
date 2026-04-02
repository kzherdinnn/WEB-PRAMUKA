import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { getAllPosts } from "@/utils/markdown";

const FeaturedBerita = () => {
    const posts = getAllPosts(["title", "date", "excerpt", "coverImage", "slug"]);
    if (!posts || posts.length === 0) return null;

    const featured = posts[0];
    const recommended = posts.slice(1, 4);

    return (
        <section className="lg:py-16 py-10 dark:bg-dark">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">
                
                {/* Featured / Berita Utama */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-midnight_text dark:text-white mb-8 flex items-center gap-3">
                        <span className="w-1 h-7 bg-primary rounded-full block"></span>
                        Berita Utama
                    </h2>
                    <Link href={`/berita/${featured.slug}`} className="group grid lg:grid-cols-2 grid-cols-1 gap-8 items-center bg-grey dark:bg-darkmode rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all">
                        <div className="relative h-80 lg:h-full overflow-hidden min-h-72">
                            <Image
                                src={featured.coverImage || "/images/event/event-1.jpg"}
                                alt={featured.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-linear-to-r from-black/20 to-transparent"></div>
                        </div>
                        <div className="p-10">
                            <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full mb-4 uppercase tracking-widest">
                                ⭐ Berita Terbaru
                            </div>
                            <h3 className="text-3xl font-black text-midnight_text dark:text-white mb-4 leading-tight group-hover:text-primary transition-colors">
                                {featured.title}
                            </h3>
                            <p className="text-muted dark:text-white/60 text-lg mb-6 line-clamp-3 leading-relaxed">
                                {featured.excerpt}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-muted dark:text-white/50 mb-8">
                                <span className="flex items-center gap-1">
                                    <Icon icon="solar:calendar-date-bold-duotone" className="text-primary" />
                                    {String(featured.date)}
                                </span>
                            </div>
                            <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-4 transition-all">
                                Baca Selengkapnya <Icon icon="solar:arrow-right-linear" />
                            </span>
                        </div>
                    </Link>
                </div>

                {/* Rekomendasi */}
                {recommended.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-bold text-midnight_text dark:text-white mb-8 flex items-center gap-3">
                            <span className="w-1 h-7 bg-secondary rounded-full block"></span>
                            Rekomendasi Untuk Kamu
                        </h2>
                        <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
                            {recommended.map((post, i) => (
                                <Link key={i} href={`/berita/${post.slug}`} className="group bg-grey dark:bg-darkmode rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all">
                                    <div className="relative h-48 overflow-hidden">
                                        <Image
                                            src={post.coverImage || "/images/event/event-1.jpg"}
                                            alt={post.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="p-5">
                                        <div className="flex items-center gap-2 text-xs text-muted dark:text-white/50 mb-3">
                                            <Icon icon="solar:calendar-date-bold-duotone" className="text-secondary" />
                                            {String(post.date)}
                                        </div>
                                        <h4 className="font-bold text-midnight_text dark:text-white leading-snug group-hover:text-primary transition-colors line-clamp-2">
                                            {post.title}
                                        </h4>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default FeaturedBerita;
