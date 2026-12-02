export interface Lesson {
  title: string;
  icon: string;
  material: string; // HTML string (ditampilkan lewat dangerouslySetInnerHTML)
  questions: { q: string; a: string[]; c: string }[];
}

export const lessons: Record<string, Lesson> = {
  bilangan: {
    title: "Bilangan & Operasi",
    icon: "🔢",
    material: `
      <h2>🌊 Mengenal Bilangan</h2>
      <p>
        Bilangan digunakan untuk menyatakan jumlah atau nilai suatu benda.
        Contohnya adalah 1, 2, 3, 4, 5, dan seterusnya.
      </p>
      <h3>➕ Penjumlahan</h3>
      <p>Penjumlahan digunakan untuk menggabungkan dua bilangan atau lebih.</p>
      <div class="formula">5 + 3 = 8</div>
      <h3>➖ Pengurangan</h3>
      <p>Pengurangan digunakan untuk mencari selisih atau mengurangi suatu bilangan.</p>
      <div class="formula">10 - 4 = 6</div>
      <h3>✖️ Perkalian</h3>
      <p>Perkalian merupakan penjumlahan yang dilakukan berulang kali.</p>
      <div class="formula">4 × 3 = 12</div>
      <h3>➗ Pembagian</h3>
      <p>Pembagian digunakan untuk membagi suatu jumlah menjadi beberapa bagian yang sama.</p>
      <div class="formula">12 ÷ 3 = 4</div>
      <div class="tip">💡 <b>Tips Pelaut:</b> Pahami operasi dasar terlebih dahulu supaya kamu lebih mudah menyelesaikan soal matematika!</div>
    `,
    questions: [
      { q: "5 + 7 = ?", a: ["10", "11", "12", "13"], c: "12" },
      { q: "8 × 3 = ?", a: ["21", "24", "27", "30"], c: "24" },
      { q: "20 ÷ 4 = ?", a: ["4", "5", "6", "8"], c: "5" },
    ],
  },

  aljabar: {
    title: "Aljabar",
    icon: "🧮",
    material: `
      <h2>🧮 Selamat Datang di Dunia Aljabar!</h2>
      <p>Aljabar adalah cabang matematika yang menggunakan huruf atau simbol untuk mewakili suatu bilangan.</p>
      <h3>🔤 Variabel</h3>
      <p>Variabel adalah huruf yang nilainya dapat berubah.</p>
      <div class="formula">x + 5 = 10</div>
      <h3>📦 Koefisien</h3>
      <p>Koefisien adalah angka yang berada di depan variabel.</p>
      <div class="formula">3x</div>
      <div class="example">3 adalah koefisien.<br>x adalah variabel.</div>
      <h3>⚓ Persamaan Sederhana</h3>
      <p>Contoh mencari nilai x:</p>
      <div class="formula">x + 5 = 10<br><br>x = 10 - 5<br>x = 5</div>
      <div class="tip">💡 <b>Tips Pelaut:</b> Tujuan kita dalam persamaan adalah menemukan nilai variabel.</div>
    `,
    questions: [
      { q: "Jika x + 4 = 10, maka x = ?", a: ["4", "5", "6", "7"], c: "6" },
      { q: "Nilai 3x jika x = 4 adalah?", a: ["7", "10", "12", "14"], c: "12" },
      { q: "Jika x - 3 = 5, maka x = ?", a: ["2", "5", "8", "10"], c: "8" },
    ],
  },

  geometri: {
    title: "Geometri",
    icon: "📐",
    material: `
      <h2>📐 Menjelajahi Geometri</h2>
      <p>Geometri mempelajari bentuk, ukuran, posisi, dan sifat suatu bangun.</p>
      <h3>⬛ Persegi</h3>
      <p>Persegi mempunyai empat sisi yang sama panjang.</p>
      <div class="formula">Luas = sisi × sisi</div>
      <div class="formula">Keliling = 4 × sisi</div>
      <h3>▭ Persegi Panjang</h3>
      <div class="formula">Luas = panjang × lebar</div>
      <div class="formula">Keliling = 2 × (panjang + lebar)</div>
      <h3>🔺 Segitiga</h3>
      <div class="formula">Luas = ½ × alas × tinggi</div>
      <div class="tip">💡 <b>Tips Pelaut:</b> Pastikan kamu mengetahui ukuran sisi yang dibutuhkan sebelum menghitung luas atau keliling.</div>
    `,
    questions: [
      { q: "Persegi memiliki sisi 5 cm. Luasnya?", a: ["10 cm²", "20 cm²", "25 cm²", "30 cm²"], c: "25 cm²" },
      { q: "Panjang 8 cm dan lebar 3 cm. Luas?", a: ["11 cm²", "24 cm²", "30 cm²", "32 cm²"], c: "24 cm²" },
      { q: "Alas 6 cm dan tinggi 4 cm. Luas segitiga?", a: ["10 cm²", "12 cm²", "16 cm²", "24 cm²"], c: "12 cm²" },
    ],
  },

  statistika: {
    title: "Statistika",
    icon: "📊",
    material: `
      <h2>📊 Mengenal Statistika</h2>
      <p>Statistika digunakan untuk mengumpulkan, mengolah, menganalisis, dan menyajikan data.</p>
      <h3>📌 Mean</h3>
      <p>Mean atau rata-rata diperoleh dengan menjumlahkan seluruh data kemudian membaginya dengan jumlah data.</p>
      <div class="formula">Mean = Jumlah seluruh data ÷ banyak data</div>
      <div class="example">Data: 4, 6, 8<br><br>Mean = (4 + 6 + 8) ÷ 3<br>Mean = 18 ÷ 3<br>Mean = 6</div>
      <h3>📍 Median</h3>
      <p>Median adalah nilai tengah setelah data diurutkan.</p>
      <h3>🔁 Modus</h3>
      <p>Modus adalah nilai yang paling sering muncul.</p>
      <div class="tip">💡 <b>Tips Pelaut:</b> Selalu urutkan data terlebih dahulu ketika ingin mencari median.</div>
    `,
    questions: [
      { q: "Mean dari 4, 6, dan 8 adalah?", a: ["5", "6", "7", "8"], c: "6" },
      { q: "Modus dari 2, 3, 3, 4, 5 adalah?", a: ["2", "3", "4", "5"], c: "3" },
      { q: "Median dari 2, 4, 6 adalah?", a: ["2", "4", "6", "8"], c: "4" },
    ],
  },

  persentase: {
    title: "Persentase & Perbandingan",
    icon: "💯",
    material: `
      <h2>💯 Menyelami Dunia Persentase</h2>
      <p>Persentase digunakan untuk menyatakan suatu bagian dari keseluruhan dalam bentuk per seratus.</p>
      <div class="formula">Persentase = bagian ÷ keseluruhan × 100%</div>
      <h3>💰 Contoh Diskon</h3>
      <p>Misalnya harga sebuah barang adalah Rp100.000 dan mendapatkan diskon 20%.</p>
      <div class="formula">20% × Rp100.000<br>= Rp20.000</div>
      <p>Jadi harga setelah diskon adalah Rp80.000.</p>
      <h3>⚖️ Perbandingan</h3>
      <p>Perbandingan digunakan untuk membandingkan dua nilai.</p>
      <div class="formula">2 : 3</div>
      <p>Artinya 2 bagian dibandingkan dengan 3 bagian.</p>
      <div class="tip">💡 <b>Tips Pelaut:</b> Jika menemukan persen, kamu bisa mengubahnya menjadi pecahan per 100.</div>
    `,
    questions: [
      { q: "20% dari 100 adalah?", a: ["10", "20", "30", "40"], c: "20" },
      { q: "10% dari 200 adalah?", a: ["10", "20", "30", "40"], c: "20" },
      { q: "Perbandingan 2 : 3 berarti...", a: ["2 dibanding 3", "3 dibanding 2", "2 ditambah 3", "3 dikurangi 2"], c: "2 dibanding 3" },
    ],
  },
};
