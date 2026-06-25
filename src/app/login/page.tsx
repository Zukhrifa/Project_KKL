"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      router.replace("/dashboard");
    }
  }, [router]);

  async function submitLogin(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        "/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        alert(result.message);
        return;
      }

      localStorage.setItem(
        "token",
        result.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(result.user)
      );

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950">
      <section className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
        {/* LEFT SIDE */}
        <div className="flex flex-col justify-between bg-slate-950 px-6 py-8 text-white sm:px-10 lg:px-14">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-emerald-400 text-lg font-bold text-slate-950">
              SA
            </div>

            <div>
              <p className="text-sm text-slate-300">
                SIM ASET
              </p>

              <h1 className="text-2xl font-semibold">
                Sistem Informasi
                Manajemen Aset
              </h1>
            </div>
          </div>

          <div className="max-w-2xl py-14">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
              Inventaris Digital Terpusat
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
              Kelola aset, ruangan,
              kondisi, mutasi,
              maintenance, dan laporan
              dalam satu sistem.
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-300">
              Sistem ini membantu
              pengelolaan aset secara
              terpusat, mulai dari
              pencatatan, pemindahan,
              pemeliharaan hingga
              pelaporan.
            </p>
          </div>

          <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
            <span>
              Role Based Access
            </span>

            <span>
              Monitoring Aset
            </span>

            <span>
              Export Laporan
            </span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center px-6 py-10">
          <form
            onSubmit={submitLogin}
            className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-2xl font-semibold text-slate-950">
              Masuk Sistem
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Login menggunakan akun
              yang terdaftar.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                  placeholder="admin@sima.local"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Password
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) =>
                    setPassword(
                      e.target.value
                    )
                  }
                  placeholder="********"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading
                  ? "Loading..."
                  : "login"}
              </button>
            </div>

            <div className="mt-6 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
              <p>
                Email:
                admin@sima.local
              </p>
              <p>
                Password: admin123
              </p>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}