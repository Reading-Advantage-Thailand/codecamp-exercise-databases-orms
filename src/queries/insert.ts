import { db } from "../db.js";
import { students, classes, enrollments } from "../schema/index.js";

export async function createStudent(data: { name: string; email: string }) {
  const [newStudent] = await db
    .insert(students)
    .values({
      name: data.name,
      email: data.email,
    })
    .returning();

  return newStudent;
}

export async function createClass(data: {
  name: string;
  subject: string;
  teacherName: string;
}) {
  const [newClass] = await db
    .insert(classes)
    .values({
      name: data.name,
      subject: data.subject,
      teacherName: data.teacherName,
    })
    .returning();

  return newClass;
}

export async function enrollStudent(data: {
  studentId: number;
  classId: number;
}) {
  const [newEnrollment] = await db
    .insert(enrollments)
    .values({
      studentId: data.studentId,
      classId: data.classId,
    })
    .returning();

  return newEnrollment;
}