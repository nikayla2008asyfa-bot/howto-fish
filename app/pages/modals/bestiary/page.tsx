"use client";

import Link from "next/link";
import { useGame } from "../../../context/GameContext";
import { useRequireAuth } from "../../../lib/useRequireAuth";
import { FISH, TIERS, TIER_META, fishImage } from "../../../lib/fish";
import GameImage from "../../../components/GameImage";

export default function BestiaryPage() {
  useRequireAuth();
  const { isReady, isLoggedIn, coins, fishCollection, sellFish } = useGame();
  if (!isReady || !isLoggedIn) return <div className="htf-shell htf-shell--center" />;

  const found = FISH.filter((f) => (fishCollection[f.id] ?? 0) > 0).length;

  return (
    <div className="htf-shell htf-shell--top">
      <div className="htf-card htf-card--lg">
        <div className="htf-heading">🐟 Fish Bestiary</div>
        <div className="htf-subtitle">Terkumpul {found} / {FISH.length} · Ikan pertama tidak bisa dijual, hanya duplikat.</div>
        <div className="htf-coins">🪙 {coins.toLocaleString("id-ID")} Coins</div>

        {TIERS.map((tier) => (
          <section key={tier} style={{ marginBottom: 28 }}>
            <div className="htf-tier-title" style={{ color: TIER_META[tier].color, borderColor: TIER_META[tier].color }}>
              {TIER_META[tier].label}
            </div>
            <div className="htf-cards-grid">
              {FISH.filter((f) => f.tier === tier).map((f) => {
                const count = fishCollection[f.id] ?? 0;
                const dupes = Math.max(0, count - 1);
                const color = TIER_META[tier].color;
                return (
                  <div key={f.id} className="htf-item-card htf-fish-card" style={{ borderColor: color }}>
                    <GameImage src={fishImage(f.id)} emoji={f.emoji} alt={f.name} size={72} grayscale={count === 0} />
                    <div className="htf-item-name" style={{ color }}>{count > 0 ? f.name : "???"}</div>
                    <div className="htf-item-price">
                      {count > 0 ? f.desc : "Belum pernah ditangkap."}
                    </div>
                    <div className="htf-item-price" style={{ marginTop: 6 }}>
                      Dimiliki: <b>{count}</b> · 🪙 {f.price}
                    </div>
                    {dupes > 0 && (
                      <div className="htf-sell-row">
                        <button className="htf-btn-secondary" onClick={() => sellFish(f.id, 1, f.price)}>
                          Jual 1
                        </button>
                        <button className="htf-btn-secondary" onClick={() => sellFish(f.id, dupes, f.price)}>
                          Jual semua ({dupes}) = 🪙 {dupes * f.price}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <Link href="/pages/dashboard" className="htf-btn-secondary" style={{ display: "inline-block", textDecoration: "none" }}>
          ← BACK TO DASHBOARD
        </Link>
      </div>
    </div>
  );
}
