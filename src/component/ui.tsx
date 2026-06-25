"use client";

import { useMemo } from "react";
import { assetInitials, rupiah, statusClass } from "../lib/data";
import type { Asset, DamageReport, Maintenance, Mutation } from "../lib/types";

export function Field({
  label,
  children,
}: Readonly<{
  label: string;
  children: React.ReactNode;
}>) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700">
      {label}
      {children}
    </label>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-3 text-2xl font-semibold text-slate-950">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{hint}</p>
    </article>
  );
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}

export function DataPanel({ title, items, wide = false }: { title: string; items: string[][]; wide?: boolean }) {
  return (
    <section className={`rounded-lg border border-slate-200 bg-white p-5 shadow-sm ${wide ? "print-area" : ""}`}>
      <SectionTitle title={title} subtitle="Data riwayat dan monitoring sesuai modul PRD." />
      <div className="mt-5 overflow-hidden rounded-lg border border-slate-200">
        <table className="data-table">
          <tbody>
            {items.map((row, rowIndex) => (
              <tr key={`${title}-${rowIndex}`}>
                {row.map((cell, cellIndex) => (
                  <td key={`${title}-${rowIndex}-${cellIndex}`}>
                    {cellIndex === row.length - 1 ? <span className={`status ${statusClass(cell)}`}>{cell}</span> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function SummaryList({ title, items }: { title: string; items: { name: string; count: number }[] }) {
  const total = items.reduce((sum, item) => sum + item.count, 0);
  return (
    <div className="rounded-lg border border-slate-200 p-5">
      <h3 className="font-semibold text-slate-950">{title}</h3>
      <div className="mt-4 grid gap-3">
        {items.map((item) => (
          <div key={item.name} className="grid grid-cols-[150px_1fr_36px] items-center gap-3 text-sm">
            <span className="text-slate-600">{item.name}</span>
            <span className="h-2 rounded bg-slate-100">
              <span className="block h-full rounded bg-sky-500" style={{ width: `${total ? (item.count / total) * 100 : 0}%` }} />
            </span>
            <span className="text-right font-semibold">{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniQr({ value }: { value: string }) {
  const cells = useMemo(() => {
    let seed = 0;
    for (let index = 0; index < value.length; index += 1) {
      seed = (seed * 31 + value.charCodeAt(index)) % 9973;
    }
    return Array.from({ length: 49 }, (_, index) => {
      const row = Math.floor(index / 7);
      const col = index % 7;
      const finder = (row < 2 && col < 2) || (row < 2 && col > 4) || (row > 4 && col < 2);
      return finder || ((seed + row * 13 + col * 17 + index) % 3 === 0);
    });
  }, [value]);

  return (
    <div className="grid h-24 w-24 grid-cols-7 gap-1 rounded-lg border border-slate-200 bg-white p-2" aria-label={`Kode QR ${value}`}>
      {cells.map((filled, index) => (
        <span key={index} className={`block rounded-[2px] ${filled ? "bg-slate-950" : "bg-slate-100"}`} />
      ))}
    </div>
  );
}

export function AssetDetail({
  asset,
  mutations,
  maintenances,
  damages,
}: {
  asset: Asset;
  mutations: Mutation[];
  maintenances: Maintenance[];
  damages: DamageReport[];
}) {
  return (
    <article className="print-area rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-5 md:flex-row">
        <div className="relative h-48 overflow-hidden rounded-lg bg-slate-200 md:w-60">
          {asset.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="h-full w-full object-cover" src={asset.photo} alt={asset.name} />
          ) : (
            <div className="grid h-full place-items-center text-3xl font-semibold text-slate-500">{assetInitials(asset.name)}</div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500">{asset.code}</p>
              <h3 className="mt-1 text-2xl font-semibold text-slate-950">{asset.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{asset.detail}</p>
            </div>
            <MiniQr value={asset.code} />
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Info label="Kategori" value={`${asset.category} / ${asset.subCategory}`} />
            <Info label="Lokasi" value={`${asset.room} - ${asset.unit}`} />
            <Info label="Kondisi" value={asset.condition} />
            <Info label="Sumber Dana" value={asset.fundSource} />
            <Info label="Kepemilikan" value={asset.ownership} />
            <Info label="Tahun" value={String(asset.year)} />
            <Info label="Harga Perolehan" value={rupiah.format(asset.acquisitionValue)} />
            <Info label="Nilai Saat Ini" value={rupiah.format(asset.currentValue)} />
            <Info label="Status" value={asset.status} />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <MiniHistory title="Riwayat Mutasi" rows={mutations.filter((item) => item.assetCode === asset.code).map((item) => `${item.date} - ${item.from} ke ${item.to}`)} />
        <MiniHistory title="Riwayat Maintenance" rows={maintenances.filter((item) => item.assetCode === asset.code).map((item) => `${item.schedule} - ${item.status}`)} />
        <MiniHistory title="Laporan Kerusakan" rows={damages.filter((item) => item.assetCode === asset.code).map((item) => `${item.date} - ${item.status}`)} />
      </div>
    </article>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 p-3">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
    </div>
  );
}

function MiniHistory({ title, rows }: { title: string; rows: string[] }) {
  return (
    <div className="rounded-lg border border-slate-200 p-4">
      <h4 className="font-semibold text-slate-950">{title}</h4>
      <div className="mt-3 grid gap-2 text-sm text-slate-600">
        {rows.length ? rows.map((row) => <p key={row}>{row}</p>) : <p>Belum ada data.</p>}
      </div>
    </div>
  );
}
