import { eq, asc } from "drizzle-orm";
import { db } from "../db.js";
import { students, classes, enrollments } from "../schema/index.js";

export async function getAllStudents() {
  return await db
    .select()
    .from(students)
    .orderBy(asc(students.name));
}

export async function getStudentById(id: number) {
  const [student] = await db
    .select()
    .from(students)
    .where(eq(students.id, id));
  
  return student || null;
}

export async function getStudentsByClass(classId: number) {
  // Inner join students and enrollments to find who is enrolled in this specific class
  return await db
    .select({
      id: students.id,
      name: students.name,
      email: students.email,
    })
    .from(students)
    .innerJoin(enrollments, eq(students.id, enrollments.studentId))
    .where(eq(enrollments.classId, classId));
}

export async function getStudentsWithEnrollments() {
  // Left join to fetch all students, including those who haven't enrolled in any classes yet
  return await db
    .select({
      studentId: students.id,
      studentName: students.name,
      className: classes.name,
    })
    .from(students)
    .leftJoin(enrollments, eq(students.id, enrollments.studentId))
    .leftJoin(classes, eq(enrollments.classId, classes.id));
}