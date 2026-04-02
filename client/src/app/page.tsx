import React from 'react'
import { Metadata } from "next";
import Hero from '@/components/Home/Hero';
import Help from '@/components/Home/Help';
import Causes from '@/components/Home/Causes';
import FutureEvents from '@/components/Home/FutureEvents';
import UrgentDonation from '@/components/Home/UrgentDonation';
import Newsletter from '@/components/Home/NewsLetter';
import Testimonial from '@/components/Home/Testimonial';
import Volunteer from '@/components/SharedComponent/Volunteer';
import TentangSingkat from '@/components/Home/TentangSingkat';
import VisiMisi from '@/components/Home/VisiMisi';
import Statistik from '@/components/Home/Statistik';
import LatestNews from '@/components/Home/LatestNews';
import GaleriPreview from '@/components/Home/GaleriPreview';
import RegistrationCTA from '@/components/Home/RegistrationCTA';

export const metadata: Metadata = {
  title: "Gerakan Pramuka | Situs Resmi",
  description: "Selamat datang di situs resmi Gerakan Pramuka.",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <TentangSingkat />
      <VisiMisi />
      <FutureEvents />
      <Statistik />
      <LatestNews />
      <GaleriPreview />
      <RegistrationCTA />
      <Testimonial />
    </main>
  )
}
