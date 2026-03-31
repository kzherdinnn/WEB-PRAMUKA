import React from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";

export default function AnggotaDashboard() {
  return (
    <div className="space-y-8">
      
      {/* Welcome & Status Banner */}
      <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white shadow-lg shadow-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -z-0" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full border-4 border-white/30 overflow-hidden shadow-inner">
              <Image 
                src="/images/testimonial/client-2.jpg" 
                alt="Foto Profil" 
                width={100} 
                height={100} 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-1">Halo, Budi Santoso!</h2>
              <p className="text-white/80 font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                Anggota Aktif • Pramuka Penegak Bantara
              </p>
            </div>
          </div>
          <button className="bg-white text-primary hover:bg-white/90 px-6 py-3 rounded-xl font-bold transition-colors shadow-sm flex items-center gap-2">
            <Icon icon="solar:pen-bold" width="20" height="20" />
            Edit Profil
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Kolom Kiri: Kartu Tanda Anggota (Digital ID) */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-white dark:bg-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark_border">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-midnight_text dark:text-white">Kartu Anggota Digital</h3>
              <button className="text-gray-400 hover:text-primary"><Icon icon="solar:download-square-bold" width="24" height="24" /></button>
            </div>
            
            {/* ID Card Design */}
            <div className="w-full aspect-[1.586/1] rounded-2xl bg-[url('/images/background/ktp-bg.jpg')] bg-cover relative overflow-hidden shadow-card group">
              {/* Fallback gradient if image not found */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700] via-[#CD853F] to-[#8B4513] opacity-90 mix-blend-multiply" />
              <div className="absolute top-0 left-0 w-full h-1/3 bg-midnight_text/90 backdrop-blur-sm" />
              
              <div className="relative z-10 p-4 h-full flex flex-col text-white">
                <div className="flex items-start justify-between">
                  <div className="flex gap-2 items-center">
                    <div className="w-8 h-8 bg-white/20 rounded-md backdrop-blur-md flex items-center justify-center p-1 border border-white/30">
                       <Image src="/images/logo/logo-white.svg" alt="Logo" width={40} height={40} className="w-full h-full object-contain drop-shadow-md" />
                    </div>
                    <div>
                      <h4 className="font-exobold text-xs uppercase tracking-wider mb-0 leading-tight">Gerakan Pramuka</h4>
                      <p className="text-[10px] text-white/70 select-none">Kwartir Nasional</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[8px] uppercase tracking-widest text-white/80 font-bold mb-0">Kartu Tanda Anggota</p>
                    <p className="text-[10px] font-bold tracking-widest text-[#FFD700]">PENEGAK</p>
                  </div>
                </div>

                <div className="mt-auto mb-2 flex gap-4">
                  <div className="w-20 h-28 border-2 border-[#FFD700] rounded-lg overflow-hidden shrink-0 bg-white/10">
                    <Image src="/images/testimonial/client-2.jpg" alt="Foto Budi" width={80} height={112} className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" />
                  </div>
                  <div className="flex flex-col justify-end pb-1 w-full">
                    <p className="text-[9px] text-[#FFD700] font-semibold uppercase tracking-wider mb-0.5">Nama Lengkap</p>
                    <h3 className="font-bold text-lg leading-tight uppercase tracking-wide drop-shadow-md mb-2">Budi Santoso</h3>
                    
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                      <div>
                        <p className="text-[8px] text-white/60 uppercase mb-0">NIA (Nomor Induk)</p>
                        <p className="text-xs font-mono font-medium">09.02.00.1234.5</p>
                      </div>
                      <div>
                        <p className="text-[8px] text-white/60 uppercase mb-0">Gugus Depan</p>
                        <p className="text-xs font-medium truncate">SMA Negeri 1 Jakarta</p>
                      </div>
                      <div>
                        <p className="text-[8px] text-white/60 uppercase mb-0">Golongan Darah</p>
                        <p className="text-xs font-medium text-[#FF0000] drop-shadow-md font-bold">O+</p>
                      </div>
                      <div>
                        <p className="text-[8px] text-white/60 uppercase mb-0">Masa Berlaku</p>
                        <p className="text-xs font-medium">12 Okt 2026</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Hologram Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform -translate-x-full group-hover:translate-x-full ease-in-out pointer-events-none" />
            </div>
            <p className="text-xs text-center mt-4 text-gray-400">Tunjukkan QR Code di kartu untuk absensi kegiatan.</p>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-dark p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-dark_border text-center">
              <div className="w-12 h-12 mx-auto bg-green-50 dark:bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-3">
                <Icon icon="solar:check-circle-bold" width="24" height="24" />
              </div>
              <h4 className="text-2xl font-bold text-midnight_text dark:text-white">12</h4>
              <p className="text-xs font-medium text-gray-500 uppercase mt-1">Kegiatan Diikuti</p>
            </div>
            <div className="bg-white dark:bg-dark p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-dark_border text-center">
              <div className="w-12 h-12 mx-auto bg-orange-50 dark:bg-orange-500/10 rounded-full flex items-center justify-center text-warning mb-3">
                <Icon icon="solar:cup-star-bold" width="24" height="24" />
              </div>
              <h4 className="text-2xl font-bold text-midnight_text dark:text-white">3</h4>
              <p className="text-xs font-medium text-gray-500 uppercase mt-1">Prestasi/TKK</p>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Detail Data & Timeline */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white dark:bg-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark_border">
            <h3 className="font-bold text-lg text-midnight_text dark:text-white mb-6">Informasi Biodata</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {[
                { label: "Nomor Induk Siswa (NIS)", val: "202301045" },
                { label: "Tempat, Tanggal Lahir", val: "Jakarta, 12 Agustus 2007" },
                { label: "Jenis Kelamin", val: "Laki-laki" },
                { label: "Agama", val: "Islam" },
                { label: "Alamat Lengkap", val: "Jl. Merdeka Selatan No. 45, RT 01/RW 02, Kec. Gambir, Jakarta Pusat" },
                { label: "Kontak / WhatsApp", val: "+62 812-3456-7890" },
                { label: "Email", val: "budi.santoso@email.com" },
                { label: "Nama Orang Tua / Wali", val: "Bpk. Santoso & Ibu Ratna" },
              ].map((info, idx) => (
                <div key={idx} className={idx === 4 ? "md:col-span-2" : ""}>
                  <p className="text-xs font-medium text-gray-500 uppercase mb-1">{info.label}</p>
                  <p className="text-sm font-semibold text-midnight_text dark:text-white">{info.val}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark_border">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-midnight_text dark:text-white">Aktivitas Terakhir</h3>
              <button className="text-primary text-sm font-semibold hover:underline">Lihat Semua</button>
            </div>
            
            <div className="space-y-6 relative before:absolute before:inset-0 before:-left-3 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 dark:before:via-dark_border before:to-transparent">
              
              {[
                { title: "Upacara Hari Pramuka", date: "14 Agu 2024", icon: "solar:flag-bold", c: "bg-red-500", desc: "Hadir sebagai petugas upacara bendera di lapangan Kwartir Cabang." },
                { title: "Perkemahan Sabtu Minggu (Persami)", date: "20-21 Jul 2024", icon: "solar:moon-stars-bold", c: "bg-blue-500", desc: "Mengikuti kegiatan jelajah malam dan api unggun." },
                { title: "Lulus Ujian SKU Bantara", date: "10 Jun 2024", icon: "solar:diploma-verified-bold", c: "bg-green-500", desc: "Berhasil menyelesaikan seluruh syarat kecakapan umum tingkat Bantara." },
              ].map((ev, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-dark bg-gray-200 dark:bg-darkmode text-gray-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${ev.c} shadow-[0_0_0_3px_rgb(255_255_255_/_20%)]`}>
                      <Icon icon={ev.icon} width="16" height="16" />
                    </div>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl shadow-sm border border-gray-100 dark:border-dark_border bg-gray-50/50 dark:bg-darkmode">
                    <div className="flex flex-col sm:flex-row items-baseline gap-2 mb-1">
                      <h4 className="font-bold text-midnight_text dark:text-white">{ev.title}</h4>
                      <span className="text-xs font-semibold text-primary">{ev.date}</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{ev.desc}</p>
                  </div>
                </div>
              ))}
              
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}
