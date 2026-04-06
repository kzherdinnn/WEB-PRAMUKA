"use client";
import { Icon } from '@iconify/react';
import { useEffect, useRef, useState } from 'react';

function useCountUp(target: number, duration: number = 2000, started: boolean = false) {
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (!started) return;
        let start = 0;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
            start += step;
            if (start >= target) { setCount(target); clearInterval(timer); }
            else setCount(Math.floor(start));
        }, 16);
        return () => clearInterval(timer);
    }, [target, duration, started]);
    return count;
}

const StatCard = ({ icon, color, value, suffix, label, started }: {
    icon: string; color: string; value: number; suffix: string; label: string; started: boolean;
}) => {
    const count = useCountUp(value, 2000, started);
    return (
        <div className="flex flex-col items-center p-8 bg-gray-50 dark:bg-dark_accent rounded-2xl shadow-sm dark:shadow-none hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border border-border dark:border-dark_border">
            <div className={`${color} w-20 h-20 rounded-full flex items-center justify-center mb-6`}>
                <Icon icon={icon} className="text-4xl" />
            </div>
            <h3 className="text-4xl font-black text-midnight_text dark:text-white mb-2">
                {count}{suffix}
            </h3>
            <p className="text-muted dark:text-white/60 font-medium text-lg uppercase tracking-wide text-center">{label}</p>
        </div>
    );
};

const Statistik = () => {
    const ref = useRef<HTMLElement>(null);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setStarted(true); observer.disconnect(); } },
            { threshold: 0.3 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const stats = [
        { label: "Anggota Aktif", value: 1250, suffix: "+", icon: "solar:users-group-rounded-bold-duotone", color: "text-primary bg-primary/10" },
        { label: "Kegiatan Selesai", value: 450, suffix: "+", icon: "solar:calendar-check-bold-duotone", color: "text-secondary bg-secondary/10" },
        { label: "Tahun Berdiri", value: 1961, suffix: "", icon: "solar:flag-bold-duotone", color: "text-warning bg-warning/10" },
        { label: "Gugus Depan", value: 25, suffix: "+", icon: "solar:home-2-bold-duotone", color: "text-error bg-error/10" },
    ];

    return (
        <section ref={ref} className="lg:py-20 py-16 bg-white dark:bg-dark">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <StatCard key={index} {...stat} started={started} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Statistik;
