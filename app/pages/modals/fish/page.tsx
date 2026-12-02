"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useGame } from "../../../context/GameContext";
import { useRequireAuth } from "../../../lib/useRequireAuth";
import { lessons } from "../../../lib/lessons";
import { getQuestions, shuffle, type Q } from "../../../lib/questions";
import { TIER_META, fishImage, rollFish, type Fish } from "../../../lib/fish";
import { ROD_BY_ID } from "../../../lib/rods";
import GameImage from "../../../components/GameImage";

type Phase = "idle" | "casting" | "waiting" | "disturbed" | "question" | "result";

const CAST_MS = 2500; // lama animasi cast
const DISTURB_MS = 6000; // lama animasi kail diganggu

/** Video animasi dengan cadangan (CSS) kalau file mp4 belum ada. */
function Anim({ src, children }: { src: string; children: React.ReactNode }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{children}</>;
  return (
    <video className="htf-anim-video" src={src} autoPlay muted loop playsInline onError={() => setFailed(true)} />
  );
}

export default function FishPage() {
  useRequireAuth();
  const { isReady, isLoggedIn, coins, activeRod, fishCollection, ensureBasicRod, addFish } = useGame();

  const [topic, setTopic] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [fish, setFish] = useState<Fish | null>(null);
  const [question, setQuestion] = useState<Q | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [result, setResult] = useState<{ won: boolean; isNew: boolean; picked: string } | null>(null);
  const [pickingTopic, setPickingTopic] = useState(true);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  // Pertama kali buka halaman Fish: Basic Rod dibeli otomatis (10 koin).
  useEffect(() => {
    if (isReady && isLoggedIn) ensureBasicRod();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady, isLoggedIn]);

  const rod = activeRod ? ROD_BY_ID[activeRod] : null;

  function cast() {
    if (!rod || !topic || phase !== "idle") return;
    const target = rollFish(rod.tiers);
    const qs = getQuestions(topic);
    const q = qs[Math.floor(Math.random() * qs.length)];
    setFish(target);
    setQuestion(q);
    setOptions(shuffle(q.a));
    setResult(null);
    setPhase("casting");

    const t1 = setTimeout(() => {
      setPhase("waiting");
      const wait = 2000 + Math.random() * 8000; // 2-10 detik
      const t2 = setTimeout(() => {
        setPhase("disturbed");
        const t3 = setTimeout(() => setPhase("question"), DISTURB_MS);
        timers.current.push(t3);
      }, wait);
      timers.current.push(t2);
    }, CAST_MS);
    timers.current.push(t1);
  }

  function answer(opt: string) {
    if (!question || !fish) return;
    const won = opt === question.c;
    const isNew = won && (fishCollection[fish.id] ?? 0) === 0;
    if (won) addFish(fish.id);
    setResult({ won, isNew, picked: opt });
    setPhase("result");
  }

  function next() {
    setPhase("idle");
    setResult(null);
    setFish(null);
  }

  if (!isReady || !isLoggedIn) return <div className="htf-shell htf-shell--center" />;

  return (
    <div className="htf-shell htf-shell--center">
      <div className="htf-card htf-card--md">
        <div className="htf-heading">🎣 Let&apos;s Go Fishing!</div>
        <div className="htf-coins">🪙 {coins.toLocaleString("id-ID")} Coins</div>

        {rod ? (
          <div className="htf-subtitle">
            Pancingan: <b>{rod.name}</b> · Topik: <b>{topic ? lessons[topic].title : "-"}</b>
          </div>
        ) : (
          <div className="htf-error">
            Kamu belum punya pancingan. Koin belum cukup untuk Basic Rod (10 koin).{" "}
            <Link href="/pages/modals/buy" style={{ color: "white" }}>Ke Shop</Link>
          </div>
        )}

        <div className="htf-scene">
          {phase === "idle" && <div className="htf-scene-text">🌊 Siap melempar kail 🌊</div>}
          {phase === "casting" && (
            <Anim src="/video/cast.mp4">
              <div className="htf-fallback-cast">🎣</div>
              <div className="htf-scene-text">Melempar kail...</div>
            </Anim>
          )}
          {phase === "waiting" && (
            <>
              <div className="htf-bobber">🔴</div>
              <div className="htf-scene-text">Menunggu ikan menggigit...</div>
            </>
          )}
          {phase === "disturbed" && (
            <Anim src="/video/disturb.mp4">
              <div className="htf-fallback-disturb">🐟💦</div>
              <div className="htf-scene-text">Kailmu diganggu ikan!</div>
            </Anim>
          )}
          {(phase === "question" || phase === "result") && <div className="htf-scene-text">🎣 Ikan menggigit!</div>}
        </div>

        <button className="htf-btn-primary" disabled={!rod || !topic || phase !== "idle"} onClick={cast}>
          FISH 🎣
        </button>
        <div className="htf-menu-grid" style={{ marginTop: 15 }}>
          <button className="htf-btn-secondary" disabled={phase !== "idle"} onClick={() => setPickingTopic(true)}>
            📚 GANTI TOPIK
          </button>
          <Link href="/pages/dashboard" className="htf-btn-secondary" style={{ textDecoration: "none", textAlign: "center" }}>
            ← DASHBOARD
          </Link>
        </div>
      </div>

      {/* Pop-up pilih topik */}
      {(pickingTopic || !topic) && (
        <div className="htf-modal-backdrop">
          <div className="htf-modal">
            <div className="htf-heading">📚 Pilih Topik Soal</div>
            <div className="htf-subtitle">Setiap ikan mengganggu kail, kamu akan dapat soal dari topik ini.</div>
            <div className="htf-topic-list">
              {Object.entries(lessons).map(([key, l]) => (
                <button
                  key={key}
                  className="htf-btn-secondary"
                  onClick={() => { setTopic(key); setPickingTopic(false); }}
                >
                  {l.icon} {l.title}
                </button>
              ))}
            </div>
            <Link href="/pages/dashboard" className="htf-link-row" style={{ display: "block", marginTop: 16, color: "white" }}>
              ← Kembali ke dashboard
            </Link>
          </div>
        </div>
      )}

      {/* Pop-up soal */}
      {phase === "question" && question && (
        <div className="htf-modal-backdrop">
          <div className="htf-modal">
            <div className="htf-subtitle">❓ Jawab dengan benar untuk menangkap ikannya!</div>
            <div className="htf-heading" style={{ marginBottom: 14 }}>{question.q}</div>
            <div className="htf-quiz-options">
              {options.map((o) => (
                <button key={o} className="htf-quiz-option" onClick={() => answer(o)}>{o}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Pop-up berhasil / gagal */}
      {phase === "result" && result && fish && question && (
        <div className="htf-modal-backdrop">
          <div className="htf-modal">
            {result.won ? (
              <>
                <div className="htf-heading">🎉 Berhasil!</div>
                <div style={{ display: "grid", placeItems: "center", margin: "12px 0" }}>
                  <GameImage src={fishImage(fish.id)} emoji={fish.emoji} alt={fish.name} size={110} />
                </div>
                <div className="htf-title" style={{ fontSize: 26, color: TIER_META[fish.tier].color }}>{fish.name}</div>
                <div className="htf-subtitle">
                  {TIER_META[fish.tier].label} · 🪙 {fish.price}
                  {result.isNew ? " · ✨ Baru di Bestiary!" : " · Duplikat (bisa dijual)"}
                </div>
              </>
            ) : (
              <>
                <div className="htf-heading">💨 Gagal!</div>
                <div style={{ fontSize: 64, margin: "10px 0" }}>🐟💨</div>
                <div className="htf-subtitle">
                  Jawabanmu salah, ikannya kabur.<br />
                  Jawaban benar: <b>{question.c}</b>
                </div>
              </>
            )}
            <button className="htf-btn-primary" onClick={next}>LANJUT MEMANCING</button>
          </div>
        </div>
      )}
    </div>
  );
}
