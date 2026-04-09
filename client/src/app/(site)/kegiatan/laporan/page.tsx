import HeroSub from "@/components/SharedComponent/HeroSub";
import LaporanContent from "@/components/Kegiatan/LaporanContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Laporan Kegiatan | Pramuka Penegak",
  description: "Laporan kegiatan yang telah terlaksana oleh Pramuka Penegak — dokumentasi, hasil, dan evaluasi kegiatan.",
};

export default function LaporanPage() {
  return (
    <>
      <HeroSub title="Laporan Kegiatan" />
      <LaporanContent />
    </>
  );
}
