import HeroSub from "@/components/SharedComponent/HeroSub";
import StrukturOrganisasi from "@/components/Tentang/StrukturOrganisasi";
import ProfilPembina from "@/components/Tentang/ProfilPembina";
import Pengurus from "@/components/Tentang/Pengurus";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Struktur Organisasi | Pramuka Penegak",
  description: "Struktur organisasi ambalan Pramuka Penegak — bagan kepengurusan, daftar pembina dan pengurus aktif.",
};

export default function StrukturPage() {
  return (
    <>
      <HeroSub title="Struktur Organisasi" />
      <StrukturOrganisasi />
      <ProfilPembina />
      <Pengurus />
    </>
  );
}
