import React from 'react'
import { Metadata } from "next";
import Hero from '@/components/Home/Hero';
import Statistik from '@/components/Home/Statistik';
import PilarPramuka from '@/components/Home/PilarPramuka';
import FutureEvents from '@/components/Home/FutureEvents';
import LatestNews from '@/components/Home/LatestNews';
import Testimonial from '@/components/Home/Testimonial';
import RegistrationCTA from '@/components/Home/RegistrationCTA';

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
      <FutureEvents />
      <LatestNews />
      <Testimonial />
      <RegistrationCTA />
    </main>
  )
}
