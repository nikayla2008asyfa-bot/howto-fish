import { lessons } from "./lessons";

export interface Q { q: string; a: string[]; c: string }

const extra: Record<string, Q[]> = {
  bilangan: [
    { q: "15 + 9 = ?", a: ["22", "23", "24", "25"], c: "24" },
    { q: "50 - 18 = ?", a: ["30", "32", "34", "38"], c: "32" },
    { q: "7 × 6 = ?", a: ["36", "42", "48", "49"], c: "42" },
    { q: "56 ÷ 8 = ?", a: ["6", "7", "8", "9"], c: "7" },
    { q: "12 × 5 = ?", a: ["50", "55", "60", "65"], c: "60" },
    { q: "100 - 37 = ?", a: ["57", "63", "67", "73"], c: "63" },
    { q: "9 × 9 = ?", a: ["72", "81", "87", "90"], c: "81" },
    { q: "144 ÷ 12 = ?", a: ["10", "11", "12", "14"], c: "12" },
  ],
  aljabar: [
    { q: "Jika x + 9 = 15, maka x = ?", a: ["5", "6", "7", "24"], c: "6" },
    { q: "Jika 2x = 14, maka x = ?", a: ["6", "7", "12", "28"], c: "7" },
    { q: "Jika x - 7 = 3, maka x = ?", a: ["4", "10", "11", "21"], c: "10" },
    { q: "Nilai 5x jika x = 3 adalah?", a: ["8", "12", "15", "35"], c: "15" },
    { q: "Jika 3x + 2 = 11, maka x = ?", a: ["2", "3", "4", "5"], c: "3" },
    { q: "Jika x ÷ 4 = 3, maka x = ?", a: ["1", "7", "12", "16"], c: "12" },
    { q: "Jika 2x + 1 = 9, maka x = ?", a: ["3", "4", "5", "8"], c: "4" },
    { q: "Koefisien dari 7y adalah?", a: ["y", "7", "1", "0"], c: "7" },
  ],
  geometri: [
    { q: "Keliling persegi dengan sisi 6 cm?", a: ["12 cm", "24 cm", "30 cm", "36 cm"], c: "24 cm" },
    { q: "Keliling persegi panjang 10 cm × 4 cm?", a: ["14 cm", "28 cm", "40 cm", "44 cm"], c: "28 cm" },
    { q: "Luas persegi dengan sisi 9 cm?", a: ["18 cm²", "36 cm²", "81 cm²", "90 cm²"], c: "81 cm²" },
    { q: "Segitiga alas 10 cm, tinggi 5 cm. Luasnya?", a: ["15 cm²", "25 cm²", "50 cm²", "100 cm²"], c: "25 cm²" },
    { q: "Luas persegi panjang 36 cm², lebar 4 cm. Panjangnya?", a: ["8 cm", "9 cm", "10 cm", "32 cm"], c: "9 cm" },
    { q: "Keliling persegi 20 cm. Panjang sisinya?", a: ["4 cm", "5 cm", "10 cm", "16 cm"], c: "5 cm" },
    { q: "Persegi panjang 7 cm × 5 cm. Luasnya?", a: ["12 cm²", "24 cm²", "35 cm²", "70 cm²"], c: "35 cm²" },
    { q: "Segitiga alas 8 cm, tinggi 3 cm. Luasnya?", a: ["11 cm²", "12 cm²", "24 cm²", "48 cm²"], c: "12 cm²" },
  ],
  statistika: [
    { q: "Mean dari 2, 4, 6, 8 adalah?", a: ["4", "5", "6", "20"], c: "5" },
    { q: "Mean dari 10, 20, 30 adalah?", a: ["10", "20", "30", "60"], c: "20" },
    { q: "Modus dari 1, 2, 2, 2, 3, 4 adalah?", a: ["1", "2", "3", "4"], c: "2" },
    { q: "Median dari 3, 9, 5 adalah?", a: ["3", "5", "9", "17"], c: "5" },
    { q: "Median dari 1, 3, 5, 7 adalah?", a: ["3", "4", "5", "16"], c: "4" },
    { q: "Modus dari 5, 6, 6, 7, 7, 7 adalah?", a: ["5", "6", "7", "9"], c: "7" },
    { q: "Mean dari 7, 8, 9, 12 adalah?", a: ["8", "9", "10", "36"], c: "9" },
    { q: "Jangkauan (terbesar - terkecil) dari 4, 9, 15 adalah?", a: ["5", "11", "15", "19"], c: "11" },
  ],
  persentase: [
    { q: "50% dari 80 adalah?", a: ["30", "40", "50", "60"], c: "40" },
    { q: "25% dari 200 adalah?", a: ["25", "40", "50", "100"], c: "50" },
    { q: "10% dari 450 adalah?", a: ["4,5", "45", "90", "450"], c: "45" },
    { q: "Diskon 20% untuk barang Rp50.000. Potongannya?", a: ["Rp5.000", "Rp10.000", "Rp20.000", "Rp40.000"], c: "Rp10.000" },
    { q: "Perbandingan 5 : 10 bentuk paling sederhana?", a: ["1 : 1", "1 : 2", "2 : 1", "5 : 2"], c: "1 : 2" },
    { q: "75% dari 40 adalah?", a: ["20", "25", "30", "35"], c: "30" },
    { q: "Pecahan ½ sama dengan berapa persen?", a: ["5%", "25%", "50%", "75%"], c: "50%" },
    { q: "Kelereng 3 : 4 dengan total 14. Bagian pertama?", a: ["3", "4", "6", "8"], c: "6" },
  ],
};

export function getQuestions(topic: string): Q[] {
  return [...(lessons[topic]?.questions ?? []), ...(extra[topic] ?? [])];
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
