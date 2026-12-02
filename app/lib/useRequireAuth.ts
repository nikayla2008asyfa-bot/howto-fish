"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGame } from "../context/GameContext";

/**
 * Dipakai di halaman yang butuh user sudah login (dashboard, shop,
 * topic, fishing). Kalau state sudah selesai dibaca dari localStorage
 * (isReady) tapi user belum login, lempar balik ke halaman login.
 */
export function useRequireAuth() {
  const router = useRouter();
  const { isReady, isLoggedIn } = useGame();

  useEffect(() => {
    if (isReady && !isLoggedIn) {
      router.replace("/startingmodal/login");
    }
  }, [isReady, isLoggedIn, router]);
}
