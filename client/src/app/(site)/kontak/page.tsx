import ContactForm from "@/components/Contact/Form";
import ContactInfo from "@/components/Contact/ContactInfo";
import SosialMedia from "@/components/Contact/SosialMedia";
import React from "react";
import HeroSub from "@/components/SharedComponent/HeroSub";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubungi Kami | Pramuka Penegak",
  description: "Kontak, alamat sekretariat, dan layanan bantuan Gerakan Pramuka.",
};

const KontakPage = () => {
  return (
    <>
      <HeroSub title="Hubungi Kami" />
      <ContactInfo />
      <ContactForm />
      <SosialMedia />
    </>
  );
};

export default KontakPage;
