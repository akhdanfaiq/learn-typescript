/**
 * An online learning platform allows students to register for programming courses. 
 * Every registration stores information about both the student and the selected course. 
 * Student information includes student ID, full name, and grade level. 
 * Course information includes the course ID, course title, instructor name, 
 * and total learning hours. Finally, the registration also records the registration date and whether the payment has been completed.
 * 
 * Task:
 * 1. Define a proper type for the registration information.
 * 2. Implement a type that you defined on 3 registration data.
 * 
 * display the registration data using console.log.
 */

type Student = {
  studentId: string;
  fullName: string;
  gradeLevel: string;
};

type Course = {
  courseId: string;
  courseTitle: string;
  instructorName: string;
  totalLearningHours: number;
};

type Registration = {
  student: Student;
  course: Course;
  registrationDate: string;
  isPaid: boolean;
};

const registrations: Registration[] = [
  {
    student: {
      studentId: "STD001",
      fullName: "Budi Santoso",
      gradeLevel: "10th Grade",
    },
    course: {
      courseId: "CRS101",
      courseTitle: "Introduction to JavaScript",
      instructorName: "John Doe",
      totalLearningHours: 20,
    },
    registrationDate: "2026-07-20",
    isPaid: true,
  },
  {
    student: {
      studentId: "STD002",
      fullName: "Siti Rahma",
      gradeLevel: "11th Grade",
    },
    course: {
      courseId: "CRS102",
      courseTitle: "Advanced TypeScript",
      instructorName: "Jane Smith",
      totalLearningHours: 35,
    },
    registrationDate: "2026-07-22",
    isPaid: false,
  },
  {
    student: {
      studentId: "STD003",
      fullName: "Andi Wijaya",
      gradeLevel: "12th Grade",
    },
    course: {
      courseId: "CRS103",
      courseTitle: "Web Development with React",
      instructorName: "Alex Johnson",
      totalLearningHours: 40,
    },
    registrationDate: "2026-07-25",
    isPaid: true,
  },
];

console.log(registrations);

