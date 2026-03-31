
import { Documentation } from "@/components/Documentation/Documentation";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Panduan | Pramuka Penegak",
    description: "Panduan lengkap keanggotaan Pramuka Penegak: cara pendaftaran, alur persetujuan, hak anggota, Tri Satya & Dasa Darma, tingkatan Penegak, dan FAQ.",
};

export default function Page() {
    return (
        <>
            <Documentation />
        </>
    );
};
