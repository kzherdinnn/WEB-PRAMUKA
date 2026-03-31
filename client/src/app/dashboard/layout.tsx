"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/dashboard/admin");

  const adminMenu = [
    { name: "Overview", path: "/dashboard/admin", icon: "solar:pie-chart-2-bold" },
    { name: "Kelola Anggota", path: "/dashboard/admin/members", icon: "solar:users-group-two-rounded-bold" },
    { name: "Kelola Kegiatan", path: "/dashboard/admin/kegiatan", icon: "solar:calendar-bold" },
    { name: "Kelola Berita", path: "/dashboard/admin/berita", icon: "solar:document-text-bold" },
    { name: "Kelola Galeri", path: "/dashboard/admin/galeri", icon: "solar:gallery-bold" },
  ];

  const userMenu = [
    { name: "Dashboard Anggota", path: "/dashboard/anggota", icon: "solar:user-id-bold" },
    { name: "Riwayat Kegiatan", path: "/dashboard/anggota/riwayat", icon: "solar:history-bold" },
  ];

  const menu = isAdmin ? adminMenu : userMenu;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-darkmode flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-dark border-r border-gray-200 dark:border-dark_border fixed h-full z-10 transition-transform">
        <div className="p-6 border-b border-gray-200 dark:border-dark_border">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
              P
            </div>
            <span className="font-bold text-lg text-midnight_text dark:text-white">
              {isAdmin ? "Admin Panel" : "Ambalan Panel"}
            </span>
          </Link>
        </div>
        
        <nav className="p-4 space-y-2">
          {menu.map((item, idx) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={idx}
                href={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive 
                    ? "bg-primary text-white font-semibold shadow-md shadow-primary/20" 
                    : "text-gray-600 dark:text-white/60 hover:bg-gray-100 dark:hover:bg-dark_border hover:text-midnight_text dark:hover:text-white"
                }`}
              >
                <Icon icon={item.icon} width="22" height="22" className={isActive ? "text-white" : "text-gray-400 dark:text-white/40"} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="absolute bottom-0 left-0 w-full p-4 border-t border-gray-200 dark:border-dark_border">
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
            <Icon icon="solar:logout-2-bold" width="22" height="22" />
            <span className="font-medium">Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-20 bg-white dark:bg-dark border-b border-gray-200 dark:border-dark_border flex items-center justify-between px-8 sticky top-0 z-10">
          <div>
            <h1 className="text-xl font-bold text-midnight_text dark:text-white">
              {menu.find(m => m.path === pathname)?.name || "Dashboard"}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
              {isAdmin ? "Admin Gudep" : "Budi Santoso"}
            </span>
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              {isAdmin ? "AD" : "BS"}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}
