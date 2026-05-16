import { db } from "../db.js";
import { students, classes, enrollments } from "../schema/index.js";
import { eq, asc } from "drizzle-orm";

export async function getAllStudents() {
  return db.select().from(students).orderBy(asc(students.name));
}

export async function getStudentById(id: number) {
  const results = await db.select().from(students).where(eq(students.id, id));
  return results[0] ?? null;
}

export async function getStudentsByClass(classId: number) {
  return db
    .select({ id: students.id, name: students.name, email: students.email })
    .from(enrollments)
    .innerJoin(students, eq(enrollments.studentId, students.id))
    .where(eq(enrollments.classId, classId));
}

export async function getStudentsWithEnrollments() {
  return db
    .select({
      studentId: students.id,
      name: students.name,
      email: students.email,
      className: classes.name,
    })
    .from(students)
    .leftJoin(enrollments, eq(students.id, enrollments.studentId))
    .leftJoin(classes, eq(enrollments.classId, classes.id));
}
