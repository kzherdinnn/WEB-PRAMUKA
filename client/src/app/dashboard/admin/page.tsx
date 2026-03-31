import React from "react";
import { Icon } from "@iconify/react";

const StatsCard = ({ title, value, icon, color }: any) => (
  <div className="bg-white dark:bg-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark_border flex items-center justify-between">
    <div>
      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-midnight_text dark:text-white">{value}</h3>
    </div>
    <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white ${color}`}>
      <Icon icon={icon} width="28" height="28" />
    </div>
  </div>
);

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Anggota" value="1,248" icon="solar:users-group-two-rounded-bold" color="bg-primary" />
        <StatsCard title="Pending Approval" value="42" icon="solar:user-speak-rounded-bold" color="bg-warning" />
        <StatsCard title="Kegiatan Aktif" value="3" icon="solar:calendar-bold" color="bg-secondary" />
        <StatsCard title="Total Galeri" value="84" icon="solar:gallery-bold" color="bg-error" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Pendaftar Terbaru */}
        <div className="lg:col-span-2 bg-white dark:bg-dark rounded-2xl shadow-sm border border-gray-100 dark:border-dark_border overflow-hidden">
          <div className="p-6 border-b border-gray-100 dark:border-dark_border flex justify-between items-center">
            <h3 className="font-bold text-lg text-midnight_text dark:text-white">Pendaftar Terbaru</h3>
            <button className="text-primary text-sm font-semibold hover:underline">Lihat Semua</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-dark_border text-gray-500 dark:text-gray-400 text-sm">
                  <th className="p-4 font-medium uppercase">Nama</th>
                  <th className="p-4 font-medium uppercase">Sekolah/Pangkalan</th>
                  <th className="p-4 font-medium uppercase">Tanggal</th>
                  <th className="p-4 font-medium uppercase">Status</th>
                  <th className="p-4 font-medium uppercase">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Dewi Sekar", sch: "SMA 1 Jakarta", date: "22 Okt 2024", st: "Pending" },
                  { name: "Andi Saputra", sch: "SMK Bisa", date: "21 Okt 2024", st: "Pending" },
                  { name: "Riska Maulana", sch: "SMA 2 Jakarta", date: "20 Okt 2024", st: "Approved" },
                  { name: "Toni Kusuma", sch: "SMP 3 Jakarta", date: "19 Okt 2024", st: "Approved" },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-50 dark:border-dark_border hover:bg-gray-50/50 dark:hover:bg-darkmode/50">
                    <td className="p-4 font-medium text-midnight_text dark:text-white">{row.name}</td>
                    <td className="p-4 text-gray-500 dark:text-gray-400">{row.sch}</td>
                    <td className="p-4 text-gray-500 dark:text-gray-400">{row.date}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        row.st === "Pending" ? "bg-warning/20 text-warning" : "bg-primary/20 text-primary"
                      }`}>
                        {row.st}
                      </span>
                    </td>
                    <td className="p-4">
                      {row.st === "Pending" && (
                        <div className="flex gap-2">
                          <button className="text-primary hover:bg-primary/10 p-1 rounded-md"><Icon icon="solar:check-circle-bold" width="20" height="20" /></button>
                          <button className="text-error hover:bg-error/10 p-1 rounded-md"><Icon icon="solar:close-circle-bold" width="20" height="20" /></button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Kegiatan Mendatang */}
        <div className="bg-white dark:bg-dark rounded-2xl shadow-sm border border-gray-100 dark:border-dark_border">
          <div className="p-6 border-b border-gray-100 dark:border-dark_border">
            <h3 className="font-bold text-lg text-midnight_text dark:text-white">Kegiatan Mendatang</h3>
          </div>
          <div className="p-6 space-y-5">
            {[
              { title: "Perkemahan Bakti", date: "28 Okt 2024", label: "Kemah" },
              { title: "Lomba Tangkas", date: "05 Nov 2024", label: "Lomba" },
              { title: "Rapat Paripurna", date: "12 Nov 2024", label: "Munas" },
            ].map((ev, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                  <Icon icon="solar:calendar-bold" width="24" height="24" />
                </div>
                <div>
                  <h4 className="font-bold text-midnight_text dark:text-white text-base">{ev.title}</h4>
                  <p className="text-gray-500 text-sm">{ev.date} · <span className="text-secondary">{ev.label}</span></p>
                </div>
              </div>
            ))}
            
            <button className="w-full py-3 rounded-xl border border-dashed border-gray-300 dark:border-dark_border text-gray-500 hover:text-primary hover:border-primary transition-colors mt-2 font-medium">
              + Tambah Kegiatan
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
