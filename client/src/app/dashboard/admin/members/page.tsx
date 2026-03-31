import React from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";

export default function ManageMembers() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-midnight_text dark:text-white">Data Anggota Pramuka</h2>
          <p className="text-gray-500 dark:text-white/60">Kelola pendaftaran, status keanggotaan, dan data profil.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-dark_border rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-darkmode transition-colors shadow-sm">
            <Icon icon="solar:export-bold" width="20" height="20" />
            <span className="font-semibold text-sm">Export Data</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-darkprimary text-white rounded-lg transition-colors shadow-md shadow-primary/20">
            <Icon icon="solar:user-plus-rounded-bold" width="20" height="20" />
            <span className="font-semibold text-sm">Tambah Anggota</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-dark p-4 rounded-xl shadow-sm border border-gray-100 dark:border-dark_border flex gap-4">
        <div className="flex-1 relative">
          <Icon icon="solar:magnifer-linear" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" width="20" height="20" />
          <input 
            type="text" 
            placeholder="Cari nama, NIA, atau email..." 
            className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-darkmode border border-gray-200 dark:border-dark_border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm"
          />
        </div>
        <select className="px-4 py-3 bg-gray-50 dark:bg-darkmode border border-gray-200 dark:border-dark_border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm font-medium text-gray-600 dark:text-gray-300 min-w-40">
          <option value="">Semua Status</option>
          <option value="pending">Menunggu Verifikasi</option>
          <option value="active">Anggota Aktif</option>
          <option value="rejected">Ditolak</option>
        </select>
        <select className="px-4 py-3 bg-gray-50 dark:bg-darkmode border border-gray-200 dark:border-dark_border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm font-medium text-gray-600 dark:text-gray-300 min-w-40">
          <option value="">Semua Tingkatan</option>
          <option value="tamu">Tamu Ambalan</option>
          <option value="bantara">Bantara</option>
          <option value="laksana">Laksana</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-dark rounded-xl shadow-sm border border-gray-100 dark:border-dark_border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-darkmode text-gray-500 dark:text-gray-400 text-sm border-b border-gray-100 dark:border-dark_border">
                <th className="p-4 font-semibold">Profil Anggota</th>
                <th className="p-4 font-semibold">Gugus Depan / Pangkalan</th>
                <th className="p-4 font-semibold">Tingkatan</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Dewi Sekar Ayu", nia: "09.111.001", email: "dewisekar@mail.com", sch: "SMA 1 Jakarta", ting: "Bantara", st: "Active" },
                { name: "Andi Saputra M", nia: "-", email: "andi.s@mail.com", sch: "SMK Bisa Mandiri", ting: "Tamu Ambalan", st: "Pending" },
                { name: "Riska Maulana", nia: "09.111.002", email: "riskam@mail.com", sch: "SMA 2 Jakarta", ting: "Laksana", st: "Active" },
                { name: "Toni Kusuma W", nia: "-", email: "tonikw@mail.com", sch: "SMP 3 Jakarta", ting: "Penggalang Terap", st: "Rejected" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-gray-50 dark:border-dark_border hover:bg-gray-50/50 dark:hover:bg-darkmode/50">
                  <td className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 overflow-hidden flex-shrink-0">
                       {/* using dummy image placeholder */}
                       <div className="w-full h-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-xs font-bold text-gray-400">
                         {row.name.substring(0,2).toUpperCase()}
                       </div>
                    </div>
                    <div>
                      <p className="font-bold text-midnight_text dark:text-white text-sm">{row.name}</p>
                      <p className="text-gray-500 text-xs">NIA: {row.nia} • {row.email}</p>
                    </div>
                  </td>
                  <td className="p-4 text-gray-600 dark:text-gray-300 text-sm font-medium">{row.sch}</td>
                  <td className="p-4">
                    <span className="bg-secondary/10 text-secondary px-3 py-1 pb-1.5 rounded-full text-xs font-bold inline-block">
                      {row.ting}
                    </span>
                  </td>
                  <td className="p-4">
                    {row.st === "Active" && <span className="bg-primary/10 text-primary px-3 py-1 pb-1.5 rounded-full text-xs font-bold inline-block border border-primary/20">Aktif</span>}
                    {row.st === "Pending" && <span className="bg-warning/10 text-warning px-3 py-1 pb-1.5 rounded-full text-xs font-bold inline-block border border-warning/20">Menunggu</span>}
                    {row.st === "Rejected" && <span className="bg-error/10 text-error px-3 py-1 pb-1.5 rounded-full text-xs font-bold inline-block border border-error/20">Ditolak</span>}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <button className="text-gray-400 hover:text-primary hover:bg-primary/10 p-2 rounded-lg transition-colors border border-transparent hover:border-primary/20" title="Detail Profil">
                        <Icon icon="solar:eye-bold" width="20" height="20" />
                      </button>
                      {row.st === "Pending" && (
                        <>
                          <button className="text-gray-400 hover:text-success hover:bg-green-500/10 p-2 rounded-lg transition-colors border border-transparent hover:border-green-500/20" title="Terima Anggota">
                            <Icon icon="solar:check-circle-bold" width="20" height="20" />
                          </button>
                          <button className="text-gray-400 hover:text-error hover:bg-error/10 p-2 rounded-lg transition-colors border border-transparent hover:border-error/20" title="Tolak">
                            <Icon icon="solar:close-circle-bold" width="20" height="20" />
                          </button>
                        </>
                      )}
                      {row.st === "Active" && (
                        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-lg transition-colors border border-transparent hover:border-gray-200" title="Edit Profil">
                          <Icon icon="solar:pen-bold" width="20" height="20" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Dummy */}
        <div className="p-4 border-t border-gray-100 dark:border-dark_border flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
          <span>Menampilkan 1 hingga 10 dari 1,248 data</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-gray-200 dark:border-dark_border rounded-md hover:bg-gray-50 dark:hover:bg-darkmode disabled:opacity-50" disabled>&lt;</button>
            <button className="px-3 py-1 border border-primary bg-primary text-white rounded-md">1</button>
            <button className="px-3 py-1 border border-gray-200 dark:border-dark_border rounded-md hover:bg-gray-50 dark:hover:bg-darkmode">2</button>
            <button className="px-3 py-1 border border-gray-200 dark:border-dark_border rounded-md hover:bg-gray-50 dark:hover:bg-darkmode">3</button>
            <span className="px-2 py-1">...</span>
            <button className="px-3 py-1 border border-gray-200 dark:border-dark_border rounded-md hover:bg-gray-50 dark:hover:bg-darkmode">125</button>
            <button className="px-3 py-1 border border-gray-200 dark:border-dark_border rounded-md hover:bg-gray-50 dark:hover:bg-darkmode">&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}
