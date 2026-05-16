import { db } from "./db.js";
import { students, classes, enrollments } from "./schema/index.js";

async function seed() {
  console.log("Seeding database...");

  await db.insert(students).values([
    { name: "Alice Chen", email: "alice@example.com" },
    { name: "Bob Smith", email: "bob@example.com" },
    { name: "Charlie Kim", email: "charlie@example.com" },
    { name: "Diana Patel", email: "diana@example.com" },
  ]);

  await db.insert(classes).values([
    { name: "Web Development 101", subject: "Programming", teacherName: "Prof. Johnson" },
    { name: "Database Design", subject: "Computer Science", teacherName: "Prof. Lee" },
    { name: "UI/UX Fundamentals", subject: "Design", teacherName: "Prof. Garcia" },
  ]);

  await db.insert(enrollments).values([
    { studentId: 1, classId: 1 },
    { studentId: 1, classId: 2 },
    { studentId: 2, classId: 1 },
    { studentId: 3, classId: 2 },
    { studentId: 3, classId: 3 },
    { studentId: 4, classId: 3 },
  ]);

  console.log("Seed complete!");
}

seed().catch(console.error);
