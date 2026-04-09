export const menuItems = [
  { name: "Home", href: "/" },
  { name: "Tentang", href: "/tentang" },
  { name: "Kegiatan", href: "/kegiatan" },
  { name: "Berita", href: "/blog" },
  { name: "Galeri", href: "/galeri" },
  { name: "Kontak", href: "/#kontak" },
];

export const helpdata: { icon: string; title: string; text: string }[] = [
  {
    icon: "/images/help/donation.svg",
    title: "Tri Satya",
    text: "Menjalankan kewajiban terhadap Tuhan, Negara Kesatuan Republik Indonesia, dan mengamalkan Pancasila.",
  },
  {
    icon: "/images/help/volunteer.svg",
    title: "Dasa Darma",
    text: "Menjadi teladan dalam kehidupan sehari-hari dengan menepati Dasa Darma Pramuka.",
  },
  {
    icon: "/images/help/food-supply.svg",
    title: "Kecakapan Hidup",
    text: "Melatih kemandirian, kepemimpinan, dan berbagai keterampilan hidup yang berguna bagi diri dan masyarakat.",
  },
];

export const CauseData: {
  image: string;
  title: string;
  slug: string;
  text: string;
  raised: string;
  goal: string;
}[] = [
  {
    image: "/images/causes/cause-1.jpg",
    title: "Perkemahan Wirakarya Tingkat Cabang",
    slug: "perkemahan-wirakarya",
    text: "Kegiatan bakti masyarakat untuk mengabdi dan membangun desa bersama pemuda daerah.",
    raised: "H-15",
    goal: "Mei 2024",
  },
  {
    image: "/images/causes/cause-2.jpg",
    title: "Pelantikan Bantara & Laksana",
    slug: "pelantikan-bantara",
    text: "Pelantikan penegak bantara dan laksana angkatan terbaru di alam bebas.",
    raised: "H-5",
    goal: "Juni 2024",
  },
  {
    image: "/images/causes/cause-3.jpg",
    title: "Latihan Gabungan SAR Pramuka",
    slug: "latihan-sar",
    text: "Pelatihan water rescue dan search and rescue bekerja sama dengan BASARNAS dan BPBD.",
    raised: "H-30",
    goal: "Agustus 2024",
  },
  {
    image: "/images/causes/cause-4.jpg",
    title: "Pramuka Peduli Bencana",
    slug: "pramuka-peduli",
    text: "Aksi cepat tanggap membantu korban bencana alam di berbagai daerah.",
    raised: "150",
    goal: "Relawan",
  },
  {
    image: "/images/causes/cause-5.jpg",
    title: "Penghijauan Hutan Mangrove",
    slug: "penghijauan-mangrove",
    text: "Aksi tanam 1000 pohon mangrove di pesisir utara sebagai bukti cinta alam.",
    raised: "1.250",
    goal: "Pohon",
  },
  {
    image: "/images/causes/cause-6.jpg",
    title: "Raimuna Cabang 2024",
    slug: "raimuna-cabang",
    text: "Ajang pertemuan besar Pramuka Penegak dan Pandega se-kabupaten.",
    raised: "5.000",
    goal: "Peserta",
  },
  {
    image: "/images/causes/cause-7.jpg",
    title: "Lomba Tingkat Pramuka Penggalang",
    slug: "lomba-tingkat",
    text: "Evaluasi dan pembinaan adik-adik penggalang melalui kompetisi sportif.",
    raised: "85",
    goal: "Regu",
  },
  {
    image: "/images/causes/cause-8.jpg",
    title: "Donor Darah Sukarela",
    slug: "donor-darah",
    text: "Setetes darah bukti bakti. Bekerja sama dengan PMI untuk menambah stok darah.",
    raised: "450",
    goal: "Kantong",
  },
  {
    image: "/images/causes/cause-9.jpg",
    title: "Scoutpreneur Bootcamp",
    slug: "scoutpreneur",
    text: "Pelatihan kewirausahaan bagi Pramuka Penegak agar mandiri secara ekonomi.",
    raised: "75",
    goal: "Peserta",
  },
];

export const Eventdata: {
  image: string;
  title: string;
  text: string;
  date: string;
  location: string;
  type: string;
  entrants: string;
  duration: string;
  category: string;
  detail: string;
  slug: string;
}[] = [
  {
    image: "/images/event/event-1.jpg",
    title: "Jambore Nasional XI Pramuka Penggalang",
    slug: "jambore-nasional",
    text: "Bumi Perkemahan Pramuka Cibubur, Jakarta Timur",
    date: "2024-08-14",
    location: "Jakarta",
    type: "Terbatas",
    entrants: "10,000",
    duration: "10 Hari",
    category: "Kegiatan, Nasional",
    detail: "Pertemuan besar Pramuka Penggalang se-Indonesia untuk mempererat tali persaudaraan, persatuan, dan kesatuan dalam wadah Gerakan Pramuka.",
  },
  {
    image: "/images/event/event-2.jpg",
    title: "Pelatihan Penanggulangan Bencana",
    slug: "pelatihan-bencana",
    text: "Pusat Pendidikan Teritorial, Bandung, Jawa Barat",
    date: "2024-09-05",
    location: "Bandung",
    type: "Open",
    entrants: "Limited",
    duration: "3 Hari",
    category: "Pelatihan, Bakti",
    detail: "Membekali anggota Pramuka dengan keahlian cepat tanggap dan mitigasi bencana bekerjasama dengan instruktur profesional.",
  },
  {
    image: "/images/event/event-3.jpg",
    title: "Lomba Cerdas Tangkas Pramuka 2024",
    slug: "cerdas-tangkas",
    text: "Gedung Olahraga Kota, Yogyakarta",
    date: "2024-10-20",
    location: "Yogyakarta",
    type: "Open",
    entrants: "20 Regu",
    duration: "2 Hari",
    category: "Kompetisi",
    detail: "Lomba kecerdasan intelektual dan ketangkasan teknik kepramukaan antar gudep untuk melatih mental dan kekompakan tim.",
  },
  {
    image: "/images/event/event-4.jpg",
    title: "Kursus Mahir Dasar (KMD) Pembina",
    slug: "kmd-pembina",
    text: "Pusdiklatcab Bhakti Kartini, Semarang",
    date: "2024-11-12",
    location: "Semarang",
    type: "Terdaftar",
    entrants: "50 Peserta",
    duration: "7 Hari",
    category: "Pendidikan, Dewasa",
    detail: "Pendidikan dan pelatihan dasar bagi calon pembina Pramuka untuk mensertifikasi keahlian menjadi pembina satuan tingkat dasar.",
  },
  {
    image: "/images/event/event-5.jpg",
    title: "Jelajah Alam dan Susur Sungai Pari",
    slug: "jelajah-alam",
    text: "Kawasan Lindung Sungai Pari, Kalimantan Timur",
    date: "2024-12-02",
    location: "Kalimantan",
    type: "Open",
    entrants: "100 Peserta",
    duration: "3 Hari",
    category: "Survival, Alam",
    detail: "Meningkatkan kesadaran lingkungan lewat ekspedisi susur sungai untuk pelestarian alam bagi anggota Pramuka Peduli Lingkungan.",
  },
  {
    image: "/images/event/event-6.jpg",
    title: "Raimuna Ranting Ceria 2025",
    slug: "raimuna-ranting",
    text: "Lapangan Taruna Bakti, Surabaya",
    date: "2025-02-10",
    location: "Surabaya",
    type: "Open",
    entrants: "Semua Penegak",
    duration: "5 Hari",
    category: "Pertemuan",
    detail: "Raimuna di tingkat kecamatan yang mengumpulkan Pramuka Penegak dan Pandega se-wilayah dengan berbagai kegiatan edukatif dan rekreasi.",
  },
];

export const footerLinks: { link: string }[] = [
  {
    link: "Sejarah Pramuka",
  },
  {
    link: "Kode Kehormatan",
  },
  {
    link: "Struktur Organisasi",
  },
  {
    link: "Program Kerja",
  },
  {
    link: "Pusat Bantuan",
  },
  {
    link: "Panduan Anggota",
  },
  {
    link: "Syarat Kecakapan Umum (SKU)",
  },
  {
    link: "Syarat Kecakapan Khusus (SKK)",
  },
  {
    link: "Kebijakan Privasi",
  },
  {
    link: "Syarat dan Ketentuan",
  },
];

export const Reviews: {
  clientImg: string;
  clientName: string;
  review: string;
  post: string;
}[] = [
  {
    clientImg: "/images/testimonial/client-1.jpg",
    clientName: "Budi Santoso",
    review:
      "Kegiatan Pramuka banyak memberikan pengalaman yang berarti bagi saya. Belajar kepemimpinan dan kemandirian langsung di alam terbuka.",
    post: "Penegak Bantara",
  },
  {
    clientImg: "/images/testimonial/client-2.jpg",
    clientName: "Siti Rahmawati",
    review:
      "Sangat bangga menjadi bagian dari Pramuka Peduli. Kami bisa terjun langsung membantu masyarakat yang membutuhkan uluran tangan.",
    post: "Penegak Laksana",
  },
];
