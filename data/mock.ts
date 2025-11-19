import { Student, Course, Grade, Announcement, Role } from '../types';

export const MOCK_STUDENTS: Student[] = [
  { id: 's1', name: 'Alice Johnson', email: 'alice@nova.edu', role: Role.STUDENT, major: 'Computer Science', gpa: 3.8, year: 3, attendance: 95, enrollmentId: '2021001' },
  { id: 's2', name: 'Bob Smith', email: 'bob@nova.edu', role: Role.STUDENT, major: 'Mechanical Eng', gpa: 3.2, year: 2, attendance: 88, enrollmentId: '2022045' },
  { id: 's3', name: 'Charlie Brown', email: 'charlie@nova.edu', role: Role.STUDENT, major: 'Business', gpa: 3.5, year: 4, attendance: 92, enrollmentId: '2020112' },
  { id: 's4', name: 'Diana Prince', email: 'diana@nova.edu', role: Role.STUDENT, major: 'Physics', gpa: 3.9, year: 1, attendance: 98, enrollmentId: '2023088' },
  { id: 's5', name: 'Evan Wright', email: 'evan@nova.edu', role: Role.STUDENT, major: 'Computer Science', gpa: 2.9, year: 2, attendance: 82, enrollmentId: '2022009' },
];

export const MOCK_COURSES: Course[] = [
  { id: 'c1', code: 'CS101', name: 'Intro to Programming', department: 'Computer Science', credits: 3, instructor: 'Dr. Turing', schedule: 'Mon/Wed 10:00 AM', studentsEnrolled: 120 },
  { id: 'c2', code: 'PHY201', name: 'Modern Physics', department: 'Physics', credits: 4, instructor: 'Dr. Einstein', schedule: 'Tue/Thu 2:00 PM', studentsEnrolled: 45 },
  { id: 'c3', code: 'BUS305', name: 'Marketing Strategy', department: 'Business', credits: 3, instructor: 'Prof. Draper', schedule: 'Fri 1:00 PM', studentsEnrolled: 80 },
  { id: 'c4', code: 'MATH202', name: 'Linear Algebra', department: 'Mathematics', credits: 3, instructor: 'Dr. Noether', schedule: 'Mon/Wed 1:00 PM', studentsEnrolled: 60 },
];

export const MOCK_GRADES: Grade[] = [
  { courseId: 'c1', studentId: 's1', score: 95, grade: 'A', semester: 'Fall 2024' },
  { courseId: 'c4', studentId: 's1', score: 88, grade: 'B+', semester: 'Fall 2024' },
  { courseId: 'c1', studentId: 's2', score: 78, grade: 'C+', semester: 'Fall 2024' },
  { courseId: 'c2', studentId: 's4', score: 98, grade: 'A+', semester: 'Fall 2024' },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  { id: 'a1', title: 'End of Semester Exams', content: 'Final exams will begin on December 15th. Please check your schedules.', date: '2024-11-20', author: 'Registrar Office' },
  { id: 'a2', title: 'Campus Maintenance', content: 'The library will be closed for maintenance this Saturday.', date: '2024-11-18', author: 'Facilities' },
];
