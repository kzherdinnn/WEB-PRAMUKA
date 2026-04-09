import HeroSub from "@/components/SharedComponent/HeroSub";
import MateriSKU from "@/components/Documentation/MateriSKU";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Materi SKU/SKK | Panduan Pramuka",
  description: "Materi lengkap Syarat Kecakapan Umum (SKU) dan Syarat Kecakapan Khusus (SKK) untuk Pramuka Penegak Bantara dan Laksana.",
};

export default function MateriPage() {
  return (
    <>
      <HeroSub title="Materi SKU & SKK" />
      <MateriSKU />
    </>
  );
}
