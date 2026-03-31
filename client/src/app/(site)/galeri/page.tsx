import HeroSub from "@/components/SharedComponent/HeroSub";
import GaleriContent from "@/components/Galeri/GaleriContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galeri | Pramuka Penegak",
  description: "Galeri foto dan video dokumentasi kegiatan Pramuka Penegak — perkemahan, pelantikan, lomba, dan bakti sosial.",
};

export default function GaleriPage() {
  return (
    <>
      <HeroSub title="Galeri Dokumentasi" />
      <GaleriContent />
    </>
  );
}
