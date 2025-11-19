import React from 'react';

export enum Role {
  ADMIN = 'ADMIN',
  STUDENT = 'STUDENT',
  GUEST = 'GUEST'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface Student extends User {
  role: Role.STUDENT;
  major: string;
  gpa: number;
  year: number;
  attendance: number; // percentage
  enrollmentId: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  department: string;
  credits: number;
  instructor: string;
  schedule: string;
  studentsEnrolled: number;
}

export interface Grade {
  courseId: string;
  studentId: string;
  score: number;
  grade: string; // A, B, C...
  semester: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  isAIGenerated?: boolean;
}

export interface NavItem {
  label: string;
  icon: React.ReactNode;
  id: string;
}