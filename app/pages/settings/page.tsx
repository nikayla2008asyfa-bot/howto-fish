"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./settings.module.css";
import { clickSound, muteSound, unmuteSound } from "../../lib/oceanAudio";
import { useRequireAuth } from "../../lib/useRequireAuth";
import { useGame } from "../../context/GameContext";

export default function SettingsPage() {
  useRequireAuth();
  const router = useRouter();
  const { resetProgress } = useGame();

  const [name, setName] = useState("");
  const [sound, setSound] = useState(true);
  const [animation, setAnimation] = useState(true);
  const [aura, setAura] = useState(true);

  useEffect(() => {
    // Baca preferensi tersimpan sekali saat mount
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync state awal dari localStorage sekali pas mount
    setName(localStorage.getItem("playerName") ?? "");
    setSound(localStorage.getItem("sound") !== "false");
    setAnimation(localStorage.getItem("animation") !== "false");
    setAura(localStorage.getItem("aura") !== "false");
  }, []);

  function toggleSound(v: boolean) {
    setSound(v);
    if (v) unmuteSound();
    else muteSound();
    clickSound(v);
  }

  function toggleAnimation(v: boolean) {
    setAnimation(v);
    clickSound(sound);
  }

  function toggleAura(v: boolean) {
    setAura(v);
    clickSound(sound);
  }

  function save() {
    if (sound) unmuteSound();
    localStorage.setItem("playerName", name);
    localStorage.setItem("sound", String(sound));
    localStorage.setItem("animation", String(animation));
    localStorage.setItem("aura", String(aura));
    clickSound(sound);
    alert("✓ Pengaturan berhasil disimpan!");
  }

  function reset() {
    clickSound(sound);
    if (confirm("Yakin ingin menghapus semua progress?")) {
      resetProgress();
      alert("✓ Progress berhasil direset!");
    }
  }

  const toggles = [
    { icon: "🔊", title: "Suara", on: "Suara aktif", off: "Suara dimatikan", value: sound, set: toggleSound },
    { icon: "✨", title: "Animasi", on: "Animasi aktif", off: "Animasi dimatikan", value: animation, set: toggleAnimation },
    { icon: "🌈", title: "Ocean Aurora", on: "Aurora aktif", off: "Aurora dimatikan", value: aura, set: toggleAura },
  ];

  const pageClass = [
    styles.page,
    !aura ? styles.auroraOff : "",
    !animation ? styles.noAnim : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={pageClass}>
      {[...Array(5)].map((_, i) => (
        <div key={i} className={styles.bubble} />
      ))}
      <div className={`${styles.fish} ${styles.one}`}>🐠</div>
      <div className={`${styles.fish} ${styles.two}`}>🐟</div>

      <main className={styles.container}>
        <div className={styles.brand}>
          <h2>OCEAN ADVENTURE</h2>
          <h1>HOW TO FISH</h1>
          <p>Personalize your fishing experience</p>
        </div>

        <div className={styles.line} />

        <div className={styles.sectionTitle}>
          <h3>Settings</h3>
          <span>Atur pengalaman bermain sesuai keinginanmu.</span>
        </div>

        <div className={styles.nameCard}>
          <div className={styles.nameLabel}>
            <div className={styles.icon}>👤</div>
            <div>
              <strong>Nama Pemain</strong>
              <small>Nama yang akan digunakan di dalam game</small>
            </div>
          </div>
          <input
            type="text"
            className={styles.nameInput}
            placeholder="Masukkan nama kamu..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {toggles.map((t) => (
          <div key={t.title} className={styles.settingCard}>
            <div className={styles.settingLeft}>
              <div className={styles.icon}>{t.icon}</div>
              <div className={styles.settingText}>
                <strong>{t.title}</strong>
                <span>{t.value ? t.on : t.off}</span>
              </div>
            </div>
            <label className={styles.switch}>
              <input
                type="checkbox"
                checked={t.value}
                onChange={(e) => t.set(e.target.checked)}
              />
              <span className={styles.slider} />
            </label>
          </div>
        ))}

        <button className={styles.reset} onClick={reset}>
          ↻ &nbsp; Reset Progress
        </button>

        <div className={styles.buttons}>
          <button className={styles.save} onClick={save}>
            Simpan Perubahan
          </button>
          <button
            className={styles.back}
            onClick={() => {
              clickSound(sound);
              router.push("/pages/dashboard");
            }}
          >
            ← Kembali
          </button>
        </div>

        <div className={styles.about}>
          <h4>HOW TO FISH</h4>
          <p>
            Game edukasi bertema laut yang menggabungkan aktivitas memancing dengan
            pembelajaran matematika.
            <br />
            Learn · Practice · Earn XP · Fish
          </p>
        </div>
      </main>
    </div>
  );
}
