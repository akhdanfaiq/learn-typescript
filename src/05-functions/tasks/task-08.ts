/**
 * An LMS stores assignment submission data at following array.
 * Business Rules
 * - Passing score = 75
 * - Students who do not submit receive 0
 * - Submitted assignments below 75 require revision.
 * 
 * The principal requests a report showing:
 * - Total students
 * - Submitted assignments
 * - Missing assignments
 * - Passed students
 * - Students requiring revision
 * - Average score
 * - Highest score
 * - Lowest score
 * 
 * Student Tasks
 * 1. Design your own functions.
 * At minimum, your solution must contain:
 * - 7 non-void functions
 * - 1 void function to display the report.
 * 
 */
const submissions = [
    {
        student: "Alya",
        submitted: true,
        score: 90
    },
    {
        student: "Budi",
        submitted: false,
        score: 0
    },
    {
        student: "Citra",
        submitted: true,
        score: 84
    },
    {
        student: "Dimas",
        submitted: true,
        score: 72
    },
    {
        student: "Eka",
        submitted: false,
        score: 0
    },
    {
        student: "Fajar",
        submitted: true,
        score: 96
    }
];

// 1. Menghitung total siswa
function getTotalStudents(
  data: { student: string; submitted: boolean; score: number }[]
): number {
  return data.length;
}

// 2. Menghitung jumlah tugas yang dikumpulkan
function getSubmittedCount(
  data: { student: string; submitted: boolean; score: number }[]
): number {
  let count = 0;
  for (const item of data) {
    if (item.submitted) count++;
  }
  return count;
}

// 3. Menghitung jumlah tugas yang belum dikumpulkan
function getMissingCount(
  data: { student: string; submitted: boolean; score: number }[]
): number {
  let count = 0;
  for (const item of data) {
    if (!item.submitted) count++;
  }
  return count;
}

// 4. Menghitung siswa yang lulus (score >= 75)
function getPassedCount(
  data: { student: string; submitted: boolean; score: number }[]
): number {
  let count = 0;
  for (const item of data) {
    if (item.submitted && item.score >= 75) count++;
  }
  return count;
}

// 5. Menghitung siswa yang perlu revisi (sudah kumpul tapi score < 75)
function getRevisionCount(
  data: { student: string; submitted: boolean; score: number }[]
): number {
  let count = 0;
  for (const item of data) {
    if (item.submitted && item.score < 75) count++;
  }
  return count;
}

// 6. Menghitung rata-rata nilai
function getAverageScore(
  data: { student: string; submitted: boolean; score: number }[]
): number {
  if (data.length === 0) return 0;
  let totalScore = 0;
  for (const item of data) {
    totalScore += item.score;
  }
  return totalScore / data.length;
}

// 7. Mencari nilai tertinggi dan terendah
function getScoreExtremes(
  data: { student: string; submitted: boolean; score: number }[]
): { highest: number; lowest: number } {
  let highest = data[0].score;
  let lowest = data[0].score;

  for (const item of data) {
    if (item.score > highest) highest = item.score;
    if (item.score < lowest) lowest = item.score;
  }

  return { highest, lowest };
}

// --- 1 FUNGSI VOID UNTUK TAMPILAN LAPORAN ---

function printLMSReport(
  data: { student: string; submitted: boolean; score: number }[]
): void {
  const extremes = getScoreExtremes(data);

  console.log("=== LAPORAN PENGUMPULAN TUGAS LMS ===");
  console.log(`Total Students         : ${getTotalStudents(data)}`);
  console.log(`Submitted Assignments  : ${getSubmittedCount(data)}`);
  console.log(`Missing Assignments    : ${getMissingCount(data)}`);
  console.log(`Passed Students        : ${getPassedCount(data)}`);
  console.log(`Students Requir. Rev.  : ${getRevisionCount(data)}`);
  console.log(`Average Score          : ${getAverageScore(data).toFixed(2)}`);
  console.log(`Highest Score          : ${extremes.highest}`);
  console.log(`Lowest Score           : ${extremes.lowest}`);
}

// Memanggil fungsi utama laporan
printLMSReport(submissions);