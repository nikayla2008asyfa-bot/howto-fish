"use client";

import Link from "next/link";
import { useGame } from "../../../context/GameContext";
import { useRequireAuth } from "../../../lib/useRequireAuth";
import { RODS, rodImage } from "../../../lib/rods";
import { TIER_META } from "../../../lib/fish";
import GameImage from "../../../components/GameImage";

export default function BuyPage() {
  useRequireAuth();
  const { isReady, isLoggedIn, coins, ownedRods, activeRod, buyRod, equipRod } = useGame();
  if (!isReady || !isLoggedIn) return <div className="htf-shell htf-shell--center" />;

  return (
    <div className="htf-shell htf-shell--top">
      <div className="htf-card htf-card--lg">
        <div className="htf-heading">🛒 Fishing Shop</div>
        <div className="htf-subtitle">Pancingan lebih bagus bisa menangkap ikan tier lebih langka.</div>
        <div className="htf-coins">🪙 {coins.toLocaleString("id-ID")} Coins</div>

        <div className="htf-cards-grid">
          {RODS.map((r) => {
            const owned = ownedRods.includes(r.id);
            const active = activeRod === r.id;
            return (
              <div key={r.id} className="htf-item-card">
                <GameImage src={rodImage(r.id)} emoji={r.icon} alt={r.name} size={72} />
                <div className="htf-item-name">{r.name}</div>
                <div className="htf-item-price" style={{ marginBottom: 8 }}>
                  {r.tiers.map((t) => (
                    <span key={t} style={{ color: TIER_META[t].color, marginRight: 6 }}>{TIER_META[t].label}</span>
                  ))}
                </div>
                <div className="htf-item-price">🪙 {r.price.toLocaleString("id-ID")}</div>
                {owned ? (
                  active ? (
                    <div className="htf-item-owned">✔ Sedang dipakai</div>
                  ) : (
                    <button className="htf-btn-secondary" style={{ marginTop: 10 }} onClick={() => equipRod(r.id)}>
                      PAKAI
                    </button>
                  )
                ) : (
                  <button
                    className="htf-btn-primary"
                    style={{ marginTop: 10 }}
                    disabled={coins < r.price}
                    onClick={() => buyRod(r.id, r.price)}
                  >
                    BELI
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <Link href="/pages/dashboard" className="htf-btn-secondary" style={{ display: "inline-block", textDecoration: "none", marginTop: 20 }}>
          ← BACK TO DASHBOARD
        </Link>
      </div>
    </div>
  );
}
