import HeroSub from "@/components/SharedComponent/HeroSub";
import TekpramContent from "@/components/Documentation/TekpramContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Teknik Pramuka | Panduan Pramuka",
  description: "Panduan teknik kepramukaan — pionering, PPGD, survival, sandi, dan berbagai keterampilan lapangan Pramuka Penegak.",
};

export default function TekpramPage() {
  return (
    <>
      <HeroSub title="Teknik Pramuka" />
      <TekpramContent />
    </>
  );
}
