import HeroSub from "@/components/SharedComponent/HeroSub";
import VisiMisi from "@/components/Tentang/VisiMisi";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visi & Misi | Pramuka Penegak",
  description: "Visi dan Misi Gerakan Pramuka — panduan arah dan tujuan organisasi Pramuka Penegak dalam membina generasi muda Indonesia.",
};

export default function VisiMisiPage() {
  return (
    <>
      <HeroSub title="Visi & Misi" />
      <VisiMisi />
    </>
  );
}
