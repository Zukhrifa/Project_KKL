"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";
import { usersSeed } from "../lib/data";
import { useAppData } from "../lib/app-context";
import type { Role } from "../lib/types";

const navigation = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Aset", href: "/aset" },
  { label: "Master Data", href: "/master-data" },
  { label: "Mutasi", href: "/mutasi" },
  { label: "Maintenance", href: "/maintenance" },
  { label: "Monitoring", href: "/monitoring" },
  { label: "Laporan", href: "/laporan" },
];

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, activeRole, setActiveRole, logout, printReport } = useAppData();

  useEffect(() => {
    if (isAuthenticated === false) {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  if (isAuthenticated !== true) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-100 text-slate-500">
        <p>Memuat sesi...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950">
      <div className="flex min-h-screen">
        <aside className="no-print hidden w-72 shrink-0 border-r border-slate-200 bg-white px-4 py-5 lg:block">
          <div className="mb-7 flex items-center gap-3 px-2">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950 text-sm font-bold text-white">SA</div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">SIM A</p>
              <p className="font-semibold text-slate-950">Manajemen Aset</p>
            </div>
          </div>
          <nav className="grid gap-1">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className={`nav-item ${pathname === item.href ? "nav-item-active" : ""}`}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Role aktif</p>
            <p className="mt-2 font-semibold text-slate-950">{activeRole}</p>
            <p className="mt-2 text-sm text-slate-500">Data demo tersimpan otomatis di localStorage browser.</p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="no-print sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Kamis, 25 Juni 2026</p>
                <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <select className="input h-11 sm:w-52" value={activeRole} onChange={(event) => setActiveRole(event.target.value as Role)}>
                  {usersSeed.map((user) => (
                    <option key={user.id} value={user.role}>
                      {user.role}
                    </option>
                  ))}
                </select>
                <button className="btn-secondary" onClick={printReport} type="button">
                  Cetak PDF
                </button>
                <button className="btn-dark" onClick={logout} type="button">
                  Keluar
                </button>
              </div>
            </div>
            <div className="mt-4 flex gap-2 overflow-x-auto lg:hidden">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className={`mobile-tab ${pathname === item.href ? "mobile-tab-active" : ""}`}>
                  {item.label}
                </Link>
              ))}
            </div>
          </header>

          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">{children}</div>
        </section>
      </div>
    </main>
  );
}
