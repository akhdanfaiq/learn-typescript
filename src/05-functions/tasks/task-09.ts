/**
 * A hospital stores patient information in the following array.
 * The hospital director requests a daily report containing:
 * - Total patients
 * - Total admitted patients
 * - Total discharged patients
 * - Number of patients in each department
 * - Highest hospital bill
 * - Lowest hospital bill
 * - Average hospital bill
 * - Total hospital revenue
 * - Names of admitted patients
 * 
 * Student Tasks
 * Design a program using multiple reusable functions.
 * 
 * Requirements
 * - Create at least 8 non-void functions.
 * - Create 1 void function to print the report.
 * - Each function should perform only one responsibility.
 * - printHospitalReport() must only display results.
 * - No duplicated calculations.
 */
const patients = [
    {
        id: "PT001",
        name: "Alya",
        age: 17,
        department: "Pediatrics",
        admitted: true,
        bill: 850000
    },
    {
        id: "PT002",
        name: "Budi",
        age: 45,
        department: "Cardiology",
        admitted: false,
        bill: 1200000
    },
    {
        id: "PT003",
        name: "Citra",
        age: 68,
        department: "Cardiology",
        admitted: true,
        bill: 2500000
    },
    {
        id: "PT004",
        name: "Dimas",
        age: 33,
        department: "Orthopedics",
        admitted: true,
        bill: 640000
    },
    {
        id: "PT005",
        name: "Eka",
        age: 14,
        department: "Pediatrics",
        admitted: false,
        bill: 350000
    }
];


// 1. Total Pasien
function getTotalPatients(
  data: { id: string; name: string; age: number; department: string; admitted: boolean; bill: number }[]
): number {
  return data.length;
}

// 2. Total Pasien Rawat Inap (Admitted)
function getTotalAdmittedPatients(
  data: { id: string; name: string; age: number; department: string; admitted: boolean; bill: number }[]
): number {
  let count = 0;
  for (const patient of data) {
    if (patient.admitted) count++;
  }
  return count;
}

// 3. Total Pasien Pulang / Rawat Jalan (Discharged)
function getTotalDischargedPatients(
  data: { id: string; name: string; age: number; department: string; admitted: boolean; bill: number }[]
): number {
  let count = 0;
  for (const patient of data) {
    if (!patient.admitted) count++;
  }
  return count;
}

// 4. Jumlah Pasien Per Departemen
function getPatientsCountByDepartment(
  data: { id: string; name: string; age: number; department: string; admitted: boolean; bill: number }[]
): { [key: string]: number } {
  const departmentCounts: { [key: string]: number } = {};
  for (const patient of data) {
    if (departmentCounts[patient.department]) {
      departmentCounts[patient.department]++;
    } else {
      departmentCounts[patient.department] = 1;
    }
  }
  return departmentCounts;
}

// 5. Total Pendapatan Rumah Sakit
function getTotalHospitalRevenue(
  data: { id: string; name: string; age: number; department: string; admitted: boolean; bill: number }[]
): number {
  let total = 0;
  for (const patient of data) {
    total += patient.bill;
  }
  return total;
}

// 6. Rata-rata Tagihan Rumah Sakit (Memanfaatkan fungsi Total Revenue)
function getAverageHospitalBill(
  data: { id: string; name: string; age: number; department: string; admitted: boolean; bill: number }[]
): number {
  if (data.length === 0) return 0;
  return getTotalHospitalRevenue(data) / data.length;
}

// 7. Tagihan Tertinggi
function getHighestHospitalBill(
  data: { id: string; name: string; age: number; department: string; admitted: boolean; bill: number }[]
): number {
  let highest = data[0].bill;
  for (const patient of data) {
    if (patient.bill > highest) highest = patient.bill;
  }
  return highest;
}

// 8. Tagihan Terendah
function getLowestHospitalBill(
  data: { id: string; name: string; age: number; department: string; admitted: boolean; bill: number }[]
): number {
  let lowest = data[0].bill;
  for (const patient of data) {
    if (patient.bill < lowest) lowest = patient.bill;
  }
  return lowest;
}

// 9. Nama-Nama Pasien Rawat Inap
function getAdmittedPatientNames(
  data: { id: string; name: string; age: number; department: string; admitted: boolean; bill: number }[]
): string[] {
  const names: string[] = [];
  for (const patient of data) {
    if (patient.admitted) {
      names.push(patient.name);
    }
  }
  return names;
}

// --- 1 FUNGSI VOID UNTUK MENAMPILKAN LAPORAN ---

function printHospitalReport(
  data: { id: string; name: string; age: number; department: string; admitted: boolean; bill: number }[]
): void {
  const deptCounts = getPatientsCountByDepartment(data);
  const admittedNames = getAdmittedPatientNames(data);

  console.log("=========================================");
  console.log("       LAPORAN HARIAN RUMAH SAKIT        ");
  console.log("=========================================");
  console.log(`Total Patients            : ${getTotalPatients(data)}`);
  console.log(`Total Admitted Patients   : ${getTotalAdmittedPatients(data)}`);
  console.log(`Total Discharged Patients : ${getTotalDischargedPatients(data)}`);
  console.log("-----------------------------------------");
  console.log("Patients Per Department:");
  for (const dept in deptCounts) {
    console.log(`  - ${dept}: ${deptCounts[dept]} patient(s)`);
  }
  console.log("-----------------------------------------");
  console.log(`Highest Hospital Bill     : Rp ${getHighestHospitalBill(data).toLocaleString("id-ID")}`);
  console.log(`Lowest Hospital Bill      : Rp ${getLowestHospitalBill(data).toLocaleString("id-ID")}`);
  console.log(`Average Hospital Bill     : Rp ${getAverageHospitalBill(data).toLocaleString("id-ID")}`);
  console.log(`Total Hospital Revenue    : Rp ${getTotalHospitalRevenue(data).toLocaleString("id-ID")}`);
  console.log("-----------------------------------------");
  console.log(`Admitted Patient Names    : ${admittedNames.join(", ")}`);
  console.log("=========================================");
}

// Memanggil laporan harian
printHospitalReport(patients);