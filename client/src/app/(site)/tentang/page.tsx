import HeroSub from "@/components/SharedComponent/HeroSub";
import Sejarah from "@/components/Tentang/Sejarah";
import VisiMisi from "@/components/Tentang/VisiMisi";
import ProfilPembina from "@/components/Tentang/ProfilPembina";
import StrukturOrganisasi from "@/components/Tentang/StrukturOrganisasi";
import Pengurus from "@/components/Tentang/Pengurus";
import MarsHymne from "@/components/Tentang/MarsHymne";
import { TriSatya } from "@/components/Documentation/TriSatya";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami | Pramuka Penegak",
  description: "Sejarah, Visi, Misi, Kemandirian, dan Kepengurusan Pramuka Penegak.",
};

export default function TentangPage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroSub title="Tentang Kami" />
      
      {/* 2. Sejarah Pramuka */}
      <Sejarah />
      
      {/* 3. Visi & Misi */}
      <VisiMisi />
      
      {/* 4. Tri Satya & Dasa Darma */}
      <div className="bg-white dark:bg-dark py-12">
        <div className="container mx-auto px-4">
          <TriSatya />
        </div>
      </div>

      {/* 5. Struktur Organisasi Ambalan */}
      <StrukturOrganisasi />
      
      {/* 6. Profil Pembina */}
      <ProfilPembina />
      
      {/* 7. Profil Pengurus */}
      <Pengurus />
      
      {/* 8. Mars & Hymne Pramuka */}
      <MarsHymne />
    </>
  );
}
