import HeroSub from "@/components/SharedComponent/HeroSub";
import RegistrationForm from "@/components/Daftar/RegistrationForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pendaftaran Anggota | Pramuka Penegak",
  description:
    "Daftarkan diri kamu sebagai anggota Pramuka Penegak. Isi formulir pendaftaran 7 langkah secara online.",
};

export default function DaftarPage() {
  return (
    <>
      <HeroSub title="Pendaftaran Anggota" />
      <RegistrationForm />
    </>
  );
}
