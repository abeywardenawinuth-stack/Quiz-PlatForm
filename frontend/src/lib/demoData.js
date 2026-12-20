// Invented quizzes, students and results for the public demo.
// Used only when the site is built with VITE_DEMO_DATA=true. Everything stays in the visitor's own browser.
export const DEMO_MODE = String(import.meta.env.VITE_DEMO_DATA || "").toLowerCase() === "true";

const DAY = 24 * 60 * 60 * 1000;
const daysFromNow = (days) => new Date(Date.now() + days * DAY).toISOString();

const QUIZZES = [
  ["demo-database", "Database Basics", "Databases", "IT", "Quiz", 20, [
    ["Which command reads rows from a table?", ["SELECT", "INSERT", "DELETE", "UPDATE", "DROP"], "SELECT returns rows without changing them."],
    ["What does a primary key do?", ["Identifies each row", "Encrypts the table", "Sorts the results", "Deletes old rows", "Creates a backup"], "Every row has its own primary key value."],
    ["Which command adds a new row?", ["INSERT", "SELECT", "ALTER", "GRANT", "JOIN"], "INSERT adds rows to a table."],
  ]],
  ["demo-network", "Introduction to Networking", "Networks", "IT", "Quiz", 15, [
    ["What does DNS do?", ["Turns names into IP addresses", "Encrypts files", "Stores passwords", "Prints documents", "Compresses images"], "DNS looks up the address that belongs to a name."],
    ["Which port does HTTPS normally use?", ["443", "21", "25", "80", "110"], "HTTPS uses port 443 by default."],
  ]],
  ["demo-programming", "Programming Fundamentals", "Programming", "ALL", "Mid Exam", 45, [
    ["What does a loop do?", ["Repeats instructions", "Stores one value", "Ends the program", "Names a file", "Draws a window"], "A loop runs the same instructions more than once."],
    ["Which value is a boolean?", ["true", "12", "hello", "3.5", "[1, 2]"], "A boolean is either true or false."],
  ]],
  ["demo-maths", "Mathematics for Computing", "Mathematics", "ALL", "Quiz", 30, [
    ["What is binary 101 in decimal?", ["5", "3", "4", "6", "101"], "1x4 + 0x2 + 1x1 = 5."],
    ["How many values can 3 bits represent?", ["8", "3", "6", "9", "16"], "2 to the power of 3 is 8."],
  ]],
];

const STUDENTS = [["Student Two", "IT", [81, 88, 70]], ["Student Three", "ENGINEERING", [null, null, 74]], ["Student Four", "BUSINESS", [null, null, 66]], ["Student Five", "IT", [58, 64, 45]]];

export function addDemoData(state) {
  // Move each right answer to a different position, so it is not always first.
  const toQuestion = (quizId, [text, options, explanation], index) => {
    const shift = (index + quizId.length) % options.length;
    const ordered = options.map((_, i) => options[(i + shift) % options.length]);
    return {
      id: `${quizId}-${index}`,
      text,
      explanation,
      questionType: "SINGLE",
      options: ordered.map((option, i) => ({ id: `${quizId}-${index}-${i}`, text: option, correct: option === options[0], optionOrder: i + 1 })),
    };
  };
  const quizzes = QUIZZES.map(([id, title, module, faculty, examType, minutes], i) => ({
    id, title, module, facultyId: faculty, targetFaculty: faculty, examType, totalMarks: 100, minutes,
    scheduledDate: "", url: "", published: true, createdAt: daysFromNow(i - 12),
  }));
  const questionsByQuiz = Object.fromEntries(QUIZZES.map((quiz) => [quiz[0], quiz[6].map((question, i) => toQuestion(quiz[0], question, i))]));

  const example = state.users.find((user) => user.role === "STUDENT");
  const others = STUDENTS.map(([name, faculty], i) => ({
    id: `demo-student-${i}`, name, email: `student${i + 2}@example.com`, password: crypto.randomUUID(),
    role: "STUDENT", faculty, motherName: "", fatherName: "", registeredAt: daysFromNow(i - 20),
  }));
  const scores = [[example, [92, 78, 85]], ...others.map((student, i) => [student, STUDENTS[i][2]])];
  const submissions = scores.flatMap(([student, marks], s) => marks.map((score, i) => score && ({
    id: `demo-submission-${s}-${i}`, studentEmail: student.email, studentName: student.name, quizId: quizzes[i].id, quizTitle: quizzes[i].title,
    score, total: 100, submittedAt: daysFromNow(i - 6 - s / 10), feedback: "Example result.", status: score >= 50 ? "Pass" : "Fail",
  })).filter(Boolean));

  return { ...state, users: [...state.users, ...others], quizzes, questionsByQuiz, submissions };
}
