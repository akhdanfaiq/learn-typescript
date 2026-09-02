/**
 * A university wants to analyze the scores of students enrolled in Backend Development.
 * The dean requests several statistics.
 * Instead of writing one long program, the developer decides to divide the work into reusable functions.
 * Required calculations:
 * Highest score
 * Lowest score
 * Average score
 * Number of students who passed (passing score = 75)
 * 
 * Finally, another function should display the complete report.
 * Student Tasks
 * 1. Create function to find highest value.
 * 2. Create function to find lowest value.
 * 3. Create function to find average value.
 * 4. Create function to return number of passing students.
 */

const scores = [
  82,
  91,
  76,
  88,
  69,
  94,
  73,
  85,
  79,
  97
];


// 1. Fungsi mencari nilai tertinggi
function findHighestScore(scores: number[]): number {
  let highest = scores[0];
  for (const score of scores) {
    if (score > highest) {
      highest = score;
    }
  }
  return highest;
}

// 2. Fungsi mencari nilai terendah
function findLowestScore(scores: number[]): number {
  let lowest = scores[0];
  for (const score of scores) {
    if (score < lowest) {
      lowest = score;
    }
  }
  return lowest;
}

// 3. Fungsi menghitung rata-rata nilai
function calculateAverage(scores: number[]): number {
  let total = 0;
  for (const score of scores) {
    total += score;
  }
  return total / scores.length;
}

// 4. Fungsi menghitung jumlah siswa yang lulus (nilai >= 75)
function countPassedStudents(scores: number[]): number {
  let passedCount = 0;
  for (const score of scores) {
    if (score >= 75) {
      passedCount++;
    }
  }
  return passedCount;
}

// Fungsi tambahan untuk menampilkan laporan lengkap
function printReport(scores: number[]): void {
  console.log("=== LAPORAN ANALISIS NILAI BACKEND DEVELOPMENT ===");
  console.log(`Nilai Tertinggi     : ${findHighestScore(scores)}`);
  console.log(`Nilai Terendah      : ${findLowestScore(scores)}`);
  console.log(`Rata-rata Nilai     : ${calculateAverage(scores)}`);
  console.log(`Siswa Lulus (>= 75) : ${countPassedStudents(scores)} dari ${scores.length} siswa`);
}


printReport(scores);