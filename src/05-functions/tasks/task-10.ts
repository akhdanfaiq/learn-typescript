/**
 * An online learning platform stores course completion information.
 * The academy director wants a dashboard containing:
 * Completion Statistics:
 * - Total enrollments
 * - Completed enrollments
 * - Incomplete enrollments
 * - Completion percentage
 * 
 * Academic Statistics:
 * - Highest score
 * - Lowest score
 * - Average score
 * - Students with passing scores (≥ 75)
 * 
 * Course Statistics:
 * - Number of students enrolled in each course
 * - Average score for each course
 * 
 * Learning Statistics:
 * - Total learning hours
 * - Average learning duration
 * 
 * Student Tasks:
 * You must design your own program architecture.
 * Requirements
 * Your solution must contain:
 * - At least 10 non-void functions
 * - At least 2 void functions
 * - No duplicated calculations
 * - Each function must have one responsibility
 * - Every printed value must come from another function
 * - Use meaningful function names and parameters
 * Reuse existing functions whenever possible
 */

const enrollments = [
    {
        student: "Alya",
        course: "TypeScript",
        completed: true,
        score: 91,
        duration: 38
    },
    {
        student: "Budi",
        course: "TypeScript",
        completed: false,
        score: 45,
        duration: 12
    },
    {
        student: "Citra",
        course: "Database",
        completed: true,
        score: 87,
        duration: 42
    },
    {
        student: "Dimas",
        course: "Backend",
        completed: true,
        score: 96,
        duration: 40
    },
    {
        student: "Eka",
        course: "Database",
        completed: false,
        score: 60,
        duration: 18
    },
    {
        student: "Fajar",
        course: "Backend",
        completed: true,
        score: 82,
        duration: 35
    },
    {
        student: "Gita",
        course: "TypeScript",
        completed: true,
        score: 88,
        duration: 36
    },
    {
        student: "Hana",
        course: "Backend",
        completed: false,
        score: 70,
        duration: 20
    }
];

// 1. Completion: Total Enrollments
function getTotalEnrollments(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): number {
  return data.length;
}

// 2. Completion: Total Completed Enrollments
function getCompletedEnrollments(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): number {
  let count = 0;
  for (const item of data) {
    if (item.completed) count++;
  }
  return count;
}

// 3. Completion: Total Incomplete Enrollments (Memanfaatkan fungsi 1 & 2)
function getIncompleteEnrollments(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): number {
  return getTotalEnrollments(data) - getCompletedEnrollments(data);
}

// 4. Completion: Completion Percentage (Memanfaatkan fungsi 1 & 2)
function getCompletionPercentage(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): number {
  const total = getTotalEnrollments(data);
  if (total === 0) return 0;
  return (getCompletedEnrollments(data) / total) * 100;
}

// 5. Academic: Highest Score
function getHighestScore(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): number {
  let highest = data[0].score;
  for (const item of data) {
    if (item.score > highest) highest = item.score;
  }
  return highest;
}

// 6. Academic: Lowest Score
function getLowestScore(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): number {
  let lowest = data[0].score;
  for (const item of data) {
    if (item.score < lowest) lowest = item.score;
  }
  return lowest;
}

// 7. Academic: Average Score
function getAverageScore(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): number {
  if (data.length === 0) return 0;
  let totalScore = 0;
  for (const item of data) {
    totalScore += item.score;
  }
  return totalScore / data.length;
}

// 8. Academic: Passing Students Count (score >= 75)
function getPassingStudentsCount(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): number {
  let count = 0;
  for (const item of data) {
    if (item.score >= 75) count++;
  }
  return count;
}

// 9. Course Stats: Student Count and Average Score per Course
function getCourseStatistics(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): { [key: string]: { count: number; averageScore: number } } {
  const result: { [key: string]: { count: number; totalScore: number; averageScore: number } } = {};

  for (const item of data) {
    if (!result[item.course]) {
      result[item.course] = { count: 0, totalScore: 0, averageScore: 0 };
    }
    result[item.course].count++;
    result[item.course].totalScore += item.score;
  }

  const finalStats: { [key: string]: { count: number; averageScore: number } } = {};
  for (const courseName in result) {
    finalStats[courseName] = {
      count: result[courseName].count,
      averageScore: result[courseName].totalScore / result[courseName].count
    };
  }

  return finalStats;
}

// 10. Learning Stats: Total Learning Hours
function getTotalLearningHours(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): number {
  let total = 0;
  for (const item of data) {
    total += item.duration;
  }
  return total;
}

// 11. Learning Stats: Average Duration (Memanfaatkan fungsi 1 & 10)
function getAverageDuration(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): number {
  const totalEnrollments = getTotalEnrollments(data);
  if (totalEnrollments === 0) return 0;
  return getTotalLearningHours(data) / totalEnrollments;
}

// ==========================================
// --- VOID FUNCTIONS (2 Fungsi) ---
// ==========================================

// Void Function 1: Menampilkan Statistik Kursus Spesifik
function printCourseStatisticsReport(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): void {
  const courseStats = getCourseStatistics(data);
  console.log("3. COURSE STATISTICS");
  console.log("-----------------------------------------");
  for (const courseName in courseStats) {
    console.log(`- Course: ${courseName}`);
    console.log(`  * Enrolled Students : ${courseStats[courseName].count}`);
    console.log(`  * Average Score     : ${courseStats[courseName].averageScore.toFixed(2)}`);
  }
}

// Void Function 2: Dashboard Utama yang Memanggil Keseluruhan Laporan
function printAcademyDashboard(
  data: { student: string; course: string; completed: boolean; score: number; duration: number }[]
): void {
  console.log("=========================================");
  console.log("       ACADEMY LEARNING DASHBOARD        ");
  console.log("=========================================\n");

  console.log("1. COMPLETION STATISTICS");
  console.log("-----------------------------------------");
  console.log(`Total Enrollments     : ${getTotalEnrollments(data)}`);
  console.log(`Completed Enrollments : ${getCompletedEnrollments(data)}`);
  console.log(`Incomplete Enrollments: ${getIncompleteEnrollments(data)}`);
  console.log(`Completion Percentage : ${getCompletionPercentage(data).toFixed(2)}%\n`);

  console.log("2. ACADEMIC STATISTICS");
  console.log("-----------------------------------------");
  console.log(`Highest Score         : ${getHighestScore(data)}`);
  console.log(`Lowest Score          : ${getLowestScore(data)}`);
  console.log(`Average Score         : ${getAverageScore(data).toFixed(2)}`);
  console.log(`Passing Students      : ${getPassingStudentsCount(data)} students\n`);

  // Memanggil void function pertama di sini
  printCourseStatisticsReport(data);
  console.log("");

  console.log("4. LEARNING STATISTICS");
  console.log("-----------------------------------------");
  console.log(`Total Learning Hours  : ${getTotalLearningHours(data)} hours`);
  console.log(`Average Duration      : ${getAverageDuration(data).toFixed(2)} hours`);
  console.log("=========================================");
}

// Memanggil dashboard utama
printAcademyDashboard(enrollments);
