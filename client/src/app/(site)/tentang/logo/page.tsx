import HeroSub from "@/components/SharedComponent/HeroSub";
import LogoLambang from "@/components/Tentang/LogoLambang";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Logo & Lambang | Pramuka Penegak",
  description: "Makna dan filosofi logo serta lambang Gerakan Pramuka Indonesia — tunas kelapa dan setiap unsurnya.",
};

export default function LogoPage() {
  return (
    <>
      <HeroSub title="Logo & Lambang Pramuka" />
      <LogoLambang />
    </>
  );
}
