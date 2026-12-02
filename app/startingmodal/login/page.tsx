"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useGame } from "../../context/GameContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useGame();
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = username.trim();

    if (!trimmed) {
      setError("Username gak boleh kosong.");
      return;
    }
    if (trimmed.length < 3) {
      setError("Username minimal 3 karakter.");
      return;
    }

    login(trimmed);
    router.push("/pages/dashboard");
  }

  return (
    <div className="htf-shell htf-shell--center">
      <form className="htf-card htf-card--sm" onSubmit={handleSubmit}>
        <div className="htf-title">HOW TO FISH</div>
        <div className="htf-subtitle">Ready to start fishing?</div>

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

        {error && <div className="htf-error">{error}</div>}

        <button type="submit" className="htf-btn-primary">
          PLAY
        </button>

        <div className="htf-link-row">
          New player?
          <Link href="/startingmodal/register">Register</Link>
        </div>
      </form>
    </div>
  );
}
