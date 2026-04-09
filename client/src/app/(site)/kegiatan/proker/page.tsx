import HeroSub from "@/components/SharedComponent/HeroSub";
import ProkerContent from "@/components/Kegiatan/ProkerContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Program Kerja | Pramuka Penegak",
  description: "Program Kerja (Proker) tahunan ambalan Pramuka Penegak — daftar rencana kegiatan, sasaran, dan jadwal pelaksanaan.",
};

export default function ProkerPage() {
  return (
    <>
      <HeroSub title="Program Kerja" />
      <ProkerContent />
    </>
  );
}
