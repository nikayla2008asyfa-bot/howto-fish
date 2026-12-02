"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useGame } from "../../context/GameContext";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useGame();
  const [username, setUsername] = useState("");
  const [fisherName, setFisherName] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const u = username.trim();
    const f = fisherName.trim();

    if (!u || !f) {
      setError("Username dan fisher name wajib diisi.");
      return;
    }
    if (u.length < 3) {
      setError("Username minimal 3 karakter.");
      return;
    }

    register(u, f);
    router.push("/pages/dashboard");
  }

  return (
    <div className="htf-shell htf-shell--center">
      <form className="htf-card htf-card--sm" onSubmit={handleSubmit}>
        <div className="htf-title">HOW TO FISH</div>
        <div className="htf-subtitle">Create your fishing account!</div>

        <div className="htf-input-box">
          <input
            className="htf-input"
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              if (error) setError("");
            }}
          />
        </div>

        <div className="htf-input-box">
          <input
            className="htf-input"
            type="text"
            placeholder="Choose your fisher name"
            value={fisherName}
            onChange={(e) => {
              setFisherName(e.target.value);
              if (error) setError("");
            }}
          />
        </div>

        {error && <div className="htf-error">{error}</div>}

        <button type="submit" className="htf-btn-primary">
          REGISTER
        </button>

        <div className="htf-link-row">
          Already a player?
          <Link href="/startingmodal/login">Login</Link>
        </div>
      </form>
    </div>
  );
}
