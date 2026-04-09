"use client"

import { getPathFunc } from "@/utils/testing";
import Link from "next/link";
import { useContext } from "react";
import { Test } from "./Test";
import { Icon } from "@iconify/react/dist/iconify.js";
import DonationFormContext from "@/app/context/donationContext";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } }
};

const Hero = () => {
  const donationInfo = useContext(DonationFormContext);
  return (
    <>
      {/* Added bg-fixed for Parallax Effect */}
      <section className="relative bg-cover text-white md:pt-40 md:pb-28 py-20 bg-no-repeat bg-[url('/images/hero/banner-bg.jpg')] lg:mt-40 sm:mt-44 mt-20 bg-fixed bg-center" >
        <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4 grid grid-cols-12 relative z-10">

          <motion.div
            className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-10 lg:col-span-6 md:col-span-8 sm:col-span-10 col-span-12 dark:bg-dark/95 border border-white/20 dark:border-dark_border"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <div className="px-4 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full flex items-center gap-2">
                <Icon icon="solar:star-fall-bold-duotone" className="text-lg animate-pulse" />
                <p className="text-sm font-bold tracking-wide">
                  Lorem Ipsum
                </p>
              </div>
              <p className="text-muted dark:text-white/60 text-xs font-semibold uppercase tracking-widest">Dolor Sit Amet</p>
            </motion.div>

            <motion.h3 variants={itemVariants} className="text-midnight_text dark:text-white text-4xl lg:text-5xl font-black mb-6 leading-tight">
              Lorem Ipsum Dolor, <br className="hidden lg:block" /> Consectetur <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">Adipiscing Elit</span>
            </motion.h3>

            <motion.p variants={itemVariants} className="text-muted dark:text-white/60 text-lg mb-8 leading-relaxed max-w-xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-2 border-y border-gray-100 dark:border-dark_border mb-8 bg-gray-50/50 dark:bg-dark_accent/50 rounded-xl">
              <div className="col-span-1 border-r border-gray-100 dark:border-dark_border px-6 py-5 group hover:bg-primary/5 transition-colors duration-300 rounded-l-xl">
                <p className="text-xs text-muted dark:text-white/60 mb-2 font-semibold uppercase tracking-wider group-hover:text-primary transition-colors">Ut Labore</p>
                <h4 className="text-3xl font-black text-secondary group-hover:scale-105 transition-transform origin-left">150+</h4>
              </div>
              <div className="col-span-1 px-6 py-5 group hover:bg-warning/5 transition-colors duration-300 rounded-r-xl">
                <p className="text-xs text-muted dark:text-white/60 mb-2 font-semibold uppercase tracking-wider group-hover:text-warning transition-colors">Et Dolore</p>
                <h4 className="text-3xl font-black text-midnight_text dark:text-white group-hover:scale-105 transition-transform origin-left">45+</h4>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center">
              <Link
                href="/daftar"
                className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-primary to-secondary px-8 py-4 text-sm font-bold text-white shadow-[0_0_40px_rgba(26,183,186,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_60px_rgba(26,183,186,0.5)] active:scale-95"
              >
                <span className="relative z-10">Daftar Sekarang</span>
                <Icon icon="solar:arrow-right-line-duotone" className="relative z-10 text-lg group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/kegiatan"
                className="group flex items-center gap-2 rounded-full border-2 border-gray-200 dark:border-dark_border px-8 py-4 text-sm font-bold text-midnight_text dark:text-white transition-all hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary active:scale-95"
              >
                <span>Lihat Kegiatan</span>
              </Link>
              <div className="hidden">
                <Test />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative Overlay for Parallax depth */}
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-dark/20 to-dark/60 pointer-events-none"></div>
      </section>
    </>

  );
};

export default Hero;
