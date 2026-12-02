"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoadingPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => router.replace("/startingmodal/login"), 4000);
    // Cadangan: kalau router macet, paksa pindah halaman.
    const fallback = setTimeout(() => { window.location.href = "/startingmodal/login"; }, 7000);
    return () => { clearTimeout(timer); clearTimeout(fallback); };
  }, [router]);

  return (
    <div className="htf-shell htf-shell--center">
      <div style={{ position: "relative", zIndex: 2, width: 420, maxWidth: "90%", textAlign: "center", color: "white" }}>
        <div className="htf-title" style={{ fontSize: 48, letterSpacing: 6, marginBottom: 35 }}>HOW TO FISH</div>
        <div style={{ fontSize: 16, letterSpacing: 2, marginBottom: 12, color: "rgba(255,255,255,0.9)" }}>Loading...</div>
        <div className="htf-progress-container"><div className="htf-progress-bar" /></div>
        <Link href="/startingmodal/login" style={{ display: "inline-block", marginTop: 20, color: "rgba(255,255,255,0.8)", fontSize: 13 }}>
          Lewati →
        </Link>
      </div>
    </div>
  );
}
