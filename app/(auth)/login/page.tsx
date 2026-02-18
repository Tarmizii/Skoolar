"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

// ── Role definitions ───────────────────────────────────────────────
interface RoleDef {
  key: string;
  label: string;
  email: string;
  redirect: string;
}

const ROLE_GROUPS: { title: string; roles: RoleDef[] }[] = [
  {
    title: "A · Manajemen Tingkat Tinggi",
    roles: [
      {
        key: "super_admin",
        label: "Super Admin",
        email: "super.admin@skoolar.id",
        redirect: "/dashboard/super-admin",
      },
      {
        key: "owner",
        label: "Owner (Yayasan)",
        email: "owner@skoolar.id",
        redirect: "/dashboard/owner",
      },
      {
        key: "kepala_sekolah",
        label: "Kepala Sekolah",
        email: "kepsek@skoolar.id",
        redirect: "/dashboard/admin/kepala-sekolah",
      },
    ],
  },
  {
    title: "B · Administrasi Sekolah",
    roles: [
      {
        key: "tu",
        label: "Staf TU",
        email: "admin.tu@skoolar.id",
        redirect: "/dashboard/admin/tu",
      },
      {
        key: "bendahara",
        label: "Bendahara",
        email: "bendahara@skoolar.id",
        redirect: "/dashboard/admin/bendahara",
      },
      {
        key: "admin_sarpras",
        label: "Admin Sarpras",
        email: "sarpras@skoolar.id",
        redirect: "/dashboard/admin/sarpras",
      },
      {
        key: "admin_kurikulum",
        label: "Admin Kurikulum",
        email: "kurikulum@skoolar.id",
        redirect: "/dashboard/admin/kurikulum",
      },
      {
        key: "admin_kesiswaan",
        label: "Admin Kesiswaan",
        email: "kesiswaan@skoolar.id",
        redirect: "/dashboard/admin/kesiswaan",
      },
      {
        key: "guru_bk",
        label: "Guru BK",
        email: "guru.bk@skoolar.id",
        redirect: "/dashboard/admin/bk",
      },
    ],
  },
  {
    title: "C · Tenaga Pendidik",
    roles: [
      {
        key: "guru_mapel",
        label: "Guru Mapel",
        email: "guru.mapel@skoolar.id",
        redirect: "/dashboard/guru",
      },
      {
        key: "wali_kelas",
        label: "Wali Kelas",
        email: "wali.kelas@skoolar.id",
        redirect: "/wali-kelas",
      },
      {
        key: "guru_ekskul",
        label: "Guru Ekskul",
        email: "guru.ekskul@skoolar.id",
        redirect: "/ekskul",
      },
    ],
  },
  {
    title: "D · Pengguna Mobile (Web View)",
    roles: [
      {
        key: "siswa",
        label: "Siswa",
        email: "siswa@skoolar.id",
        redirect: "/dashboard/siswa",
      },
      {
        key: "orang_tua",
        label: "Orang Tua",
        email: "ortu@skoolar.id",
        redirect: "/mobile/home",
      },
    ],
  },
];

// ── Spinner SVG ────────────────────────────────────────────────────
function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={`animate-spin ${className ?? "size-4"}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

// ── Main component ─────────────────────────────────────────────────
export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingRole, setLoadingRole] = useState<string | null>(null);

  // ── Main login handler ─────────────────────────────────
  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    // Simulated login delay
    await new Promise((r) => setTimeout(r, 1500));

    toast.success("Login Berhasil", {
      description: `Selamat datang, ${email}`,
    });

    setIsLoading(false);
  }

  // ── Quick login handler ────────────────────────────────
  async function handleQuickLogin(role: RoleDef) {
    setLoadingRole(role.key);

    // Pre-fill form visually
    setEmail(role.email);
    setPassword("password123");

    // Small delay so user can see the pre-fill
    await new Promise((r) => setTimeout(r, 800));

    // Persist role
    localStorage.setItem("user_role", role.key);
    localStorage.setItem(
      "auth_token",
      `dev_token_${role.key}`
    );

    toast.success(`Login Berhasil sebagai ${role.label}`, {
      description: `Mengalihkan ke ${role.redirect}…`,
    });

    // Short pause for toast visibility then redirect
    await new Promise((r) => setTimeout(r, 600));
    router.push(role.redirect);
    setLoadingRole(null);
  }

  return (
      <Card className="w-full max-w-[500px] shadow-lg">
        {/* ── Branding ──────────────────────────────────── */}
        <CardHeader className="items-center text-center pb-2">
          {/* Logo placeholder */}
          <div className="flex items-center justify-center size-14 rounded-xl bg-primary/10 mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-8 text-primary"
            >
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" />
            </svg>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">
            Skoolar
          </CardTitle>
          <CardDescription className="text-muted-foreground text-sm">
            Sistem Manajemen Sekolah Terintegrasi
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-6">
          {/* ── Login form ────────────────────────────────── */}
          <form onSubmit={handleLogin} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="nama@skoolar.id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="h-10"
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Kata Sandi</Label>
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  className="h-auto px-0 text-xs text-muted-foreground"
                >
                  Lupa Kata Sandi?
                </Button>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="h-10"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full mt-1 h-10 font-semibold"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Spinner /> Memproses…
                </>
              ) : (
                "Masuk"
              )}
            </Button>
          </form>

          {/* ── Separator ─────────────────────────────────── */}
          <div className="relative">
            <Separator />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-3 text-xs text-muted-foreground whitespace-nowrap">
              Mode Pengembangan: Masuk Cepat
            </span>
          </div>

          {/* ── Quick login grid ──────────────────────────── */}
          <div className="grid gap-4">
            {ROLE_GROUPS.map((group) => (
              <div key={group.title} className="grid gap-2">
                <p className="text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                  {group.title}
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {group.roles.map((role) => {
                    const active = loadingRole === role.key;
                    return (
                      <Button
                        key={role.key}
                        variant="outline"
                        size="sm"
                        className="h-8 text-[0.7rem] leading-tight px-1.5 justify-center"
                        disabled={loadingRole !== null}
                        onClick={() => handleQuickLogin(role)}
                      >
                        {active ? <Spinner className="size-3" /> : role.label}
                      </Button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
  );
}
