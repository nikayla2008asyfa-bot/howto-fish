"use client";
import { useEffect, useState } from "react";

/** Video latar di semua halaman: public/video/background.mp4 */
export default function BackgroundVideo() {
  const [failed, setFailed] = useState(false);
  useEffect(() => () => document.body.classList.remove("htf-has-video"), []);
  if (failed) return null;
  return (
    <video
      className="htf-bgvideo"
      src="/video/background.mp4"
      autoPlay
      muted
      loop
      playsInline
      onCanPlay={() => document.body.classList.add("htf-has-video")}
      onError={() => { document.body.classList.remove("htf-has-video"); setFailed(true); }}
    />
  );
}
