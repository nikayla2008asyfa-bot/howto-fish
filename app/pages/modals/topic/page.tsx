"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./topic.module.css";
import { lessons } from "../../../lib/lessons";
import { useRequireAuth } from "../../../lib/useRequireAuth";

type Screen = "topics" | "lesson" | "quiz" | "finish";

const CARDS = [
  { key: "bilangan", icon: "🔢", title: "Bilangan & Operasi", desc: "Penjumlahan, pengurangan, perkalian, dan pembagian.", level: "⭐ Pemula" },
  { key: "aljabar", icon: "🧮", title: "Aljabar", desc: "Variabel, koefisien, dan persamaan sederhana.", level: "⭐ Pemula" },
  { key: "geometri", icon: "📐", title: "Geometri", desc: "Bangun datar, luas, keliling, dan segitiga.", level: "⭐⭐ Menengah" },
  { key: "statistika", icon: "📊", title: "Statistika", desc: "Mean, median, modus, dan data.", level: "⭐⭐ Menengah" },
  { key: "persentase", icon: "💯", title: "Persentase & Perbandingan", desc: "Persen, diskon, dan perbandingan.", level: "⭐⭐ Menengah" },
];

export default function TopicPage() {
  useRequireAuth();
  const router = useRouter();

  const [screen, setScreen] = useState<Screen>("topics");
  const [topic, setTopic] = useState("bilangan");
  const [current, setCurrent] = useState(0);
  const [feedback, setFeedback] = useState<{ text: string; color: string } | null>(null);
  const [locked, setLocked] = useState(false);

  const lesson = lessons[topic];
  const questions = lesson.questions;

  function go(next: Screen) {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openLesson(key: string) {
    setTopic(key);
    go("lesson");
  }

  function startQuiz() {
    setCurrent(0);
    setFeedback(null);
    setLocked(false);
    go("quiz");
  }

  function checkAnswer(answer: string) {
    if (locked) return;

    if (answer === questions[current].c) {
      setFeedback({ text: "🎉 BENAR! ⭐", color: "#7dffd7" });
      setLocked(true);

      setTimeout(() => {
        setFeedback(null);
        setLocked(false);
        if (current + 1 >= questions.length) {
          go("finish");
        } else {
          setCurrent((c) => c + 1);
        }
      }, 800);
    } else {
      setFeedback({ text: "🐟 Belum tepat! Coba lagi!", color: "#ffd0d0" });
    }
  }

  function goFishing() {
    router.push("/pages/modals/fish");
  }

  return (
    <div className={styles.page}>
      {[...Array(6)].map((_, i) => (
        <div key={i} className={styles.bubble} />
      ))}
      <div className={`${styles.fish} ${styles.one}`}>🐠</div>
      <div className={`${styles.fish} ${styles.two}`}>🐟</div>

      <div className={styles.container}>
        {screen === "topics" && (
          <section>
            <div className={styles.logo}>HOW TO FISH</div>
            <div className={styles.subtitle}>🎣 Learn • Practice • Fish</div>
            <div className={styles.wave}>🌊 🐚 🪸 🐠 🌊</div>
            <h1 className={styles.title}>📚 MATH TOPICS</h1>
            <p className={styles.description}>
              Pilih materi matematika yang ingin kamu pelajari!
              <br />
              Pelajari dulu materinya sebelum mulai latihan 🧠✨
            </p>

            <div className={styles.topics}>
              {CARDS.map((c) => (
                <button
                  key={c.key}
                  className={styles.topicCard}
                  onClick={() => openLesson(c.key)}
                >
                  <div className={styles.icon}>{c.icon}</div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <span className={styles.level}>{c.level}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {screen === "lesson" && (
          <section>
            <div className={styles.lessonHeader}>
              <div className={styles.lessonIcon}>{lesson.icon}</div>
              <h1>{lesson.title}</h1>
              <p>📖 Pelajari materi terlebih dahulu sebelum mengerjakan latihan.</p>
            </div>

            <div className={styles.progressArea}>
              <div className={styles.progressInfo}>
                <span>📚 Materi</span>
                <span>Selesai</span>
              </div>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: "100%" }} />
              </div>
            </div>

            <div
              className={styles.material}
              dangerouslySetInnerHTML={{ __html: lesson.material }}
            />

            <div className={styles.buttons}>
              <button className={styles.backButton} onClick={() => go("topics")}>
                🌊 Pilih Topik
              </button>
              <button className={styles.mainButton} onClick={startQuiz}>
                MULAI LATIHAN 🧠
              </button>
            </div>
          </section>
        )}

        {screen === "quiz" && (
          <section>
            <div className={styles.lessonHeader}>
              <div className={styles.lessonIcon}>🧠</div>
              <h1>Math Challenge</h1>
              <p>{lesson.title}</p>
            </div>

            <div className={styles.progressArea}>
              <div className={styles.progressInfo}>
                <span>🎯 Tantangan</span>
                <span>
                  {current + 1} / {questions.length}
                </span>
              </div>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${((current + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <div className={styles.quizCard}>
              <div className={styles.question}>{questions[current].q}</div>
              <div className={styles.answers}>
                {questions[current].a.map((ans) => (
                  <button
                    key={ans}
                    className={styles.answer}
                    onClick={() => checkAnswer(ans)}
                    disabled={locked}
                  >
                    {ans}
                  </button>
                ))}
              </div>
              <div className={styles.feedback} style={{ color: feedback?.color }}>
                {feedback?.text}
              </div>
            </div>
          </section>
        )}

        {screen === "finish" && (
          <section className={styles.finish}>
            <div className={styles.finishIcon}>🎉🐠</div>
            <h1>Lesson Complete!</h1>
            <p>Kamu berhasil menyelesaikan latihan matematika! 🌊</p>
            <button className={styles.mainButton} onClick={goFishing}>
              LANJUT MEMANCING 🎣
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
