import HeroSub from "@/components/SharedComponent/HeroSub";
import AgendaContent from "@/components/Kegiatan/AgendaContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agenda Mendatang | Pramuka Penegak",
  description: "Agenda kegiatan Pramuka Penegak yang akan datang — daftar jadwal perkemahan, latihan, lomba, dan bakti sosial.",
};

export default function AgendaPage() {
  return (
    <>
      <HeroSub title="Agenda Mendatang" />
      <AgendaContent />
    </>
  );
}
