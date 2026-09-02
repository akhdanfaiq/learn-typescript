/**
 * The homeroom teacher stores attendance information as follows.
 * The school wants to display an attendance report.
 * The report should include:
 * - Total Present
 * - Total Absent
 * - Names of absent students
 * The report is displayed directly on the console.
 * Student Tasks:
 * - Create a function named printAttendanceReport.
 * - The function receives the attendance array.
 * - Use looping and conditions.
 * - Display the report inside the function.
 * - The function should not return any value.
 */
const attendances = [
    { name: "Alya", present: true },
    { name: "Budi", present: false },
    { name: "Citra", present: true },
    { name: "Dimas", present: true },
    { name: "Eka", present: false }
]; 

// Fungsi untuk mencetak laporan kehadiran
function printAttendanceReport(
  attendanceList: { name: string; present: boolean }[]
): void {
  let totalPresent = 0;
  let totalAbsent = 0;
  const absentStudents: string[] = [];

  // Looping dan kondisi
  for (const student of attendanceList) {
    if (student.present) {
      totalPresent++;
    } else {
      totalAbsent++;
      absentStudents.push(student.name);
    }
  }

  // Menampilkan laporan langsung ke console
  console.log("=== LAPORAN KEHADIRAN SISWA ===");
  console.log(`Total Present : ${totalPresent}`);
  console.log(`Total Absent  : ${totalAbsent}`);
  console.log(`Absent Students: ${absentStudents.join(", ")}`);
}

// Memanggil fungsi
printAttendanceReport(attendances);