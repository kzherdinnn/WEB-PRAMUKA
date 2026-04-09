import HeroSub from "@/components/SharedComponent/HeroSub";
import PrestasiContent from "@/components/Kegiatan/PrestasiContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prestasi Ambalan | Pramuka Penegak",
  description: "Daftar prestasi dan penghargaan yang diraih oleh Pramuka Penegak dalam berbagai kompetisi dan kejuaraan.",
};

export default function PrestasiPage() {
  return (
    <>
      <HeroSub title="Prestasi Ambalan" />
      <PrestasiContent />
    </>
  );
}
