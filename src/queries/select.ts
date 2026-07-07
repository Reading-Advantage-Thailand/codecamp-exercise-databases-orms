import { eq, asc } from "drizzle-orm";
import { db } from "../db.js";
import { students, classes, enrollments } from "../schema/index.js";

export async function getAllStudents() {
  // Return all students ordered by name (ascending)
  return await db
    .select()
    .from(students)
    .orderBy(asc(students.name));
}

export async function getStudentById(id: number) {
  // Return a single student by ID, or null if not found
  const [student] = await db
    .select()
    .from(students)
    .where(eq(students.id, id));
  
  return student || null;
}

export async function getStudentsByClass(classId: number) {
  // Return all students enrolled in the given class
  // Join enrollments with students to fetch matching records
  const results = await db
    .select({
      id: students.id,
      name: students.name,
      email: students.email,
    })
    .from(enrollments)
    .innerJoin(students, eq(enrollments.studentId, students.id))
    .where(eq(enrollments.classId, classId));

  return results;
}

export async function getStudentsWithEnrollments() {
  // Return all students with their enrolled class names
  // Use a left join on enrollments and classes to gather complete relationships
  const results = await db
    .select({
      studentId: students.id,
      studentName: students.name,
      className: classes.name,
      subject: classes.subject,
    })
    .from(students)
    .leftJoin(enrollments, eq(students.id, enrollments.studentId))
    .leftJoin(classes, eq(enrollments.classId, classes.id));

  return results;
}
