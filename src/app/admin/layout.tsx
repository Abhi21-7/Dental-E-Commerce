"use client";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { Stethoscope, Package, LayoutDashboard, Loader2 } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      router.push("/");
      return;
    }
    fetch("/api/admin/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.isAdmin) setIsAdmin(true);
        else router.push("/");
      })
      .catch(() => router.push("/"))
      .finally(() => setChecking(false));
  }, [isLoaded, isSignedIn, router]);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen flex">
      <aside className="w-60 bg-white border-r border-border shrink-0 hidden md:flex flex-col">
        <Link href="/admin" className="flex items-center gap-2 h-16 px-5 border-b border-border font-heading font-bold">
          <Stethoscope className="w-6 h-6 text-primary" />
          <span>Natural <span className="text-primary">Dental</span></span>
        </Link>
        <nav className="flex-1 p-3 space-y-1">
          <Link href="/admin" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
            <LayoutDashboard className="w-4 h-4" /> Dashboard
          </Link>
          <Link href="/admin/products" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
            <Package className="w-4 h-4" /> Products
          </Link>
        </nav>
        <div className="p-4 border-t border-border flex items-center gap-3">
          <UserButton />
          <Link href="/" className="text-xs text-muted-foreground hover:text-foreground">View Site</Link>
        </div>
      </aside>
      <main className="flex-1 bg-muted/30">
        <header className="md:hidden bg-white border-b border-border flex items-center justify-between h-16 px-4">
          <Link href="/admin" className="font-heading font-bold text-sm">Dental Equipments Admin</Link>
          <UserButton />
        </header>
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
