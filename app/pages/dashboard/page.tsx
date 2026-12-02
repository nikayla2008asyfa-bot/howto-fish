"use client";

import { useRouter } from "next/navigation";
import { useGame } from "../../context/GameContext";
import { useRequireAuth } from "../../lib/useRequireAuth";

export default function DashboardPage() {
  const router = useRouter();
  const { isReady, isLoggedIn, fisherName, coins } = useGame();
  useRequireAuth();

  if (!isReady || !isLoggedIn) {
    return <div className="htf-shell htf-shell--center" />;
  }

  return (
    <div className="htf-shell htf-shell--center">
      <div className="htf-card htf-card--md">
        <div className="htf-title">HOW TO FISH</div>
        <div style={{ color: "white", fontSize: 22, fontWeight: "bold", marginBottom: 8 }}>
          Welcome, {fisherName || "Fisher"}!
        </div>
        <div className="htf-subtitle">Ready to explore the underwater world?</div>

        <div className="htf-coins">🪙 {coins.toLocaleString("id-ID")} Coins</div>

        <button
          className="htf-btn-primary"
          style={{ marginBottom: 20 }}
          onClick={() => router.push("/pages/modals/fish")}
        >
          START FISHING
        </button>

        <div className="htf-menu-grid">
          <button className="htf-btn-secondary" onClick={() => router.push("/pages/modals/topic")}>
            📚 LEARN
          </button>
          <button className="htf-btn-secondary" onClick={() => router.push("/pages/modals/buy")}>
            🛒 SHOP
          </button>
          <button className="htf-btn-secondary" onClick={() => router.push("/pages/modals/bestiary")}>
            🐟 BESTIARY
          </button>
          <button className="htf-btn-secondary" onClick={() => router.push("/pages/settings")}>
            ⚙ SETTINGS
          </button>
        </div>
      </div>
    </div>
  );
}
