import HeroSub from "@/components/SharedComponent/HeroSub";
import Sejarah from "@/components/Tentang/Sejarah";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sejarah | Pramuka Penegak",
  description: "Sejarah berdiri dan perkembangan Gerakan Pramuka dari masa ke masa — perjalanan panjang organisasi kepanduan Indonesia.",
};

export default function SejarahPage() {
  return (
    <>
      <HeroSub title="Sejarah Pramuka" />
      <Sejarah />
    </>
  );
}
