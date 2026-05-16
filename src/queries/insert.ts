import { db } from "../db.js";
import { students, classes, enrollments } from "../schema/index.js";

export async function createStudent(data: { name: string; email: string }) {
  const [result] = await db.insert(students).values(data).returning();
  return result;
}

export async function createClass(data: { name: string; subject: string; teacherName: string }) {
  const [result] = await db.insert(classes).values(data).returning();
  return result;
}

export async function enrollStudent(data: { studentId: number; classId: number }) {
  const [result] = await db.insert(enrollments).values(data).returning();
  return result;
}
