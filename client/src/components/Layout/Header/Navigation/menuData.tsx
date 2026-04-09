import { HeaderItem } from "@/types/menu";

export const headerData: HeaderItem[] = [
  { label: "Beranda", href: "/" },
  { 
    label: "Tentang", 
    href: "#",
    submenu: [
      { label: "Visi & Misi", href: "/tentang/visi-misi" },
      { label: "Sejarah", href: "/tentang/sejarah" },
      { label: "Struktur Organisasi", href: "/tentang/struktur" },
      { label: "Logo & Lambang", href: "/tentang/logo" },
    ]
  },
  { 
    label: "Kegiatan", 
    href: "#",
    submenu: [
      { label: "Program Kerja", href: "/kegiatan/proker" },
      { label: "Agenda Mendatang", href: "/kegiatan/agenda" },
      { label: "Laporan Kegiatan", href: "/kegiatan/laporan" },
      { label: "Prestasi Ambalan", href: "/kegiatan/prestasi" },
    ]
  },
  { label: "Berita", href: "/berita" },
  { label: "Galeri", href: "/galeri" },
  { 
    label: "Panduan", 
    href: "#",
    submenu: [
      { label: "Materi SKU/SKK", href: "/documentation/materi" },
      { label: "Administrasi", href: "/documentation/administrasi" },
      { label: "Teknik Pramuka", href: "/documentation/tekpram" },
      { label: "Aturan Seragam", href: "/documentation/seragam" },
    ]
  },
  { label: "Kontak", href: "/#kontak" },
];
