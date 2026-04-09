import React from 'react'
import { Metadata } from "next";
import Hero from '@/components/Home/Hero';
import Statistik from '@/components/Home/Statistik';
import PilarPramuka from '@/components/Home/PilarPramuka';
import GaleriKeseruan from '@/components/Home/GaleriKeseruan';
import EdukasiPramuka from '@/components/Home/EdukasiPramuka';
import FutureEvents from '@/components/Home/FutureEvents';
import LatestNews from '@/components/Home/LatestNews';
import PrestasiHome from '@/components/Home/PrestasiHome';
import Testimonial from '@/components/Home/Testimonial';
import FaqPramuka from '@/components/Home/FaqPramuka';
import RegistrationCTA from '@/components/Home/RegistrationCTA';
import ContactForm from "@/components/Contact/Form";
import ContactInfo from "@/components/Contact/ContactInfo";
import SosialMedia from "@/components/Contact/SosialMedia";

export const metadata: Metadata = {
  title: "Beranda | Gerakan Pramuka",
  description: "Selamat datang di situs resmi Gerakan Pramuka. Bergabunglah dan kembangkan potensi kepemimpinan, keterampilan, dan pengabdian masyarakat bersama kami.",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Statistik />
      <PilarPramuka />
      <GaleriKeseruan />
      <EdukasiPramuka />
      <FutureEvents />
      <LatestNews />
      <PrestasiHome />
      <Testimonial />
      <FaqPramuka />
      <RegistrationCTA />
      
      <section id="kontak" className="pt-20 dark:bg-dark -mt-10">
         <div className="text-center mb-2 px-4">
            <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
               Layanan Informasi
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-midnight_text dark:text-white mb-4">
               Hubungi Kami
            </h2>
            <p className="text-muted dark:text-white/60 max-w-2xl mx-auto text-base">
               Punya pertanyaan tentang pendaftaran atau program kegiatan? Jangan ragu untuk menghubungi kami.
            </p>
         </div>
         <ContactInfo />
         <ContactForm />
         <SosialMedia />
      </section>
    </main>
  )
}
