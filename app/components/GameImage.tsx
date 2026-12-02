"use client";
import { useState } from "react";

/** Menampilkan gambar dari public/. Kalau file belum ada, tampil emoji cadangan. */
export default function GameImage({ src, emoji, alt, size = 72, grayscale = false }: {
  src: string; emoji: string; alt: string; size?: number; grayscale?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const style = { width: size, height: size, filter: grayscale ? "grayscale(1) brightness(0.3)" : undefined };
  if (failed) {
    return <div style={{ ...style, fontSize: size * 0.7, display: "grid", placeItems: "center" }}>{emoji}</div>;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} style={{ ...style, objectFit: "contain" }} onError={() => setFailed(true)} />;
}
