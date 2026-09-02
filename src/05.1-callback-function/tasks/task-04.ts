/**
 * An LMS stores assignment scores:
 */
const scores = [92, 68, 84, 73, 95, 61, 88];
/**
 * The LMS needs to perform different analyses:
 * 1. Determine whether each student passed. Passing grade is 70.
 * 2. Convert each score into a grade.
 * | Score | Grade |
 * | ----- | ----- |
 * | ≥ 90  | A     |
 * | ≥ 80  | B     |
 * | ≥ 70  | C     |
 * | < 70  | D     |
 * 
 * 3. Calculate a score after adding 5 bonus points.
 * 4. Determine whether the score is considered excellent. 
 * Score with more than 90 will be "Excellent", otherwise "Reguler".
 * 
 * 
 * Instead of creating four separate loops, create a reusable function that receives a callback responsible for transforming a score.
 */

function processScores(
  scores: number[],
  callback: (score: number) => string | number | boolean
) {
  return scores.map(callback);
}

// 1. Menentukan lulus atau tidak
const passed = processScores(scores, (score) =>
  score >= 70 ? "Passed" : "Failed"
);

// 2. Menentukan grade
const grades = processScores(scores, (score) => {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else {
    return "D";
  }
});

// 3. Menambahkan bonus 5 poin
const bonusScores = processScores(scores, (score) => score + 5);

// 4. Menentukan Excellent atau Reguler
const categories = processScores(scores, (score) =>
  score > 90 ? "Excellent" : "Reguler"
);

// Display hasil
console.log("=== Passing Status ===");
scores.forEach((score, index) => {
  console.log(`Score ${score} : ${passed[index]}`);
});

console.log("\n=== Grade ===");
scores.forEach((score, index) => {
  console.log(`Score ${score} : ${grades[index]}`);
});

console.log("\n=== Bonus Score ===");
scores.forEach((score, index) => {
  console.log(`Score ${score} : ${bonusScores[index]}`);
});

console.log("\n=== Category ===");
scores.forEach((score, index) => {
  console.log(`Score ${score} : ${categories[index]}`);
});