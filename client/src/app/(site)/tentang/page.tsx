import HeroSub from "@/components/SharedComponent/HeroSub";
import Sejarah from "@/components/Tentang/Sejarah";
import VisiMisi from "@/components/Tentang/VisiMisi";
import Pengurus from "@/components/Tentang/Pengurus";
import { TriSatya } from "@/components/Documentation/TriSatya";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami | Pramuka Penegak",
  description: "Sejarah, Visi, Misi, dan Kepengurusan Pramuka Penegak Ambalan.",
};

export default function TentangPage() {
  return (
    <>
      <HeroSub title="Tentang Kami" />
      <Sejarah />
      <VisiMisi />
      <div className="bg-grey dark:bg-dark py-12">
        <div className="container mx-auto">
           {/* Reusing Tri Satya & Dasa Darma from documentation */}
          <TriSatya />
        </div>
      </div>
      <Pengurus />
    </>
  );
}
