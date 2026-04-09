import HeroSub from "@/components/SharedComponent/HeroSub";
import AdministrasiContent from "@/components/Documentation/AdministrasiContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Administrasi | Panduan Pramuka",
  description: "Panduan administrasi organisasi Pramuka Penegak — surat menyurat, pembukuan, laporan kegiatan, dan tata kelola kesekretariatan.",
};

export default function AdministrasiPage() {
  return (
    <>
      <HeroSub title="Panduan Administrasi" />
      <AdministrasiContent />
    </>
  );
}
