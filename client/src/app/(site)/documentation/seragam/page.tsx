import HeroSub from "@/components/SharedComponent/HeroSub";
import SeragamContent from "@/components/Documentation/SeragamContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aturan Seragam | Panduan Pramuka",
  description: "Panduan penggunaan seragam Pramuka Penegak — tata cara pemakaian, atribut, tanda kecakapan, dan aturan seragam resmi.",
};

export default function SeragamPage() {
  return (
    <>
      <HeroSub title="Aturan Seragam" />
      <SeragamContent />
    </>
  );
}
