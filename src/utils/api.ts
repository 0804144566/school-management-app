// src/utils/api.ts
import { Student, Grade, AttendanceRecord, TeacherActivity, Assignment, UserRole, AssessmentType, TimeBlock } from '../types';

// Determine base URL for API (for development, use proxy; for production, use absolute URL)
const API_BASE_URL = import.meta.env.DEV ? '/api' : '/.netlify/functions/server';

// --- Auth ---
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
};

export const login = async (credentials: any) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  if (!response.ok) throw new Error('Failed to login');
  const data = await response.json();
  // localStorage.setItem('token', data.token); // Removed: store handles token persistence
  return data; // Now includes token and role
};

export const register = async (credentials: { username: string; password: string; name: string; email: string; phone?: string }) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  if (!response.ok) throw new Error('Failed to register');
  const data = await response.json();
  // localStorage.setItem('token', data.token); // Removed: store handles token persistence
  return data; // Now includes token and role 
};


// --- Students ---
export const fetchStudents = async (): Promise<Student[]> => {
  const response = await fetch(`${API_BASE_URL}/students`, { headers: getAuthHeaders() });
  if (!response.ok) throw new Error('Failed to fetch students');
  const data = await response.json();
  // Map MongoDB _id to frontend id
  return data.map((item: any) => ({ ...item, id: item._id }));
};

export const addStudent = async (studentData: { name: string; gradeLevel: string; profilePictureUrl?: string }): Promise<Student> => {
  const response = await fetch(`${API_BASE_URL}/students`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(studentData),
  });
  if (!response.ok) throw new Error('Failed to add student');
  const data = await response.json();
  return { ...data, id: data._id };
};

export const updateStudentProfilePicture = async (studentId: string, profilePictureUrl: string | undefined): Promise<Student> => {
  const response = await fetch(`${API_BASE_URL}/students/${studentId}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ profilePictureUrl }),
  });
  if (!response.ok) throw new Error('Failed to update student profile picture');
  const data = await response.json();
  return { ...data, id: data._id };
};

// --- Grades ---
export const fetchGrades = async (): Promise<Grade[]> => {
  const response = await fetch(`${API_BASE_URL}/grades`,{ headers: getAuthHeaders() });
  if (!response.ok) throw new Error('Failed to fetch grades');
  const data = await response.json();
  // Map MongoDB _id to frontend id, and student object to studentId string
  return data.map((item: any) => ({ ...item, id: item._id, studentId: item.student._id || item.student }));
};

export const addGrade = async (gradeData: Omit<Grade, 'id'>): Promise<Grade> => {
  const response = await fetch(`${API_BASE_URL}/grades`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({
      studentId: gradeData.studentId, // Ensure studentId is sent
      subject: gradeData.subject,
      score: gradeData.score,
      date: gradeData.date,
    }),
  });
  if (!response.ok) throw new Error('Failed to add grade');
  const data = await response.json();
  return { ...data, id: data._id, studentId: data.student };
};

// --- Attendance ---
export const fetchAttendance = async (): Promise<AttendanceRecord[]> => {
  const response = await fetch(`${API_BASE_URL}/attendance`, { headers: getAuthHeaders() });
  if (!response.ok) throw new Error('Failed to fetch attendance');
  const data = await response.json();
  return data.map((item: any) => ({ ...item, id: item._id, studentId: item.student._id || item.student }));
};

export const addOrUpdateAttendance = async (attendanceData: Omit<AttendanceRecord, 'id'>): Promise<AttendanceRecord> => {
  // The backend will handle if it's an update or new add based on studentId and date
  const response = await fetch(`${API_BASE_URL}/attendance`, {
    method: 'POST', // POST is used for both add and update in the backend logic
    headers: getAuthHeaders(),
    body: JSON.stringify({
      studentId: attendanceData.studentId,
      date: attendanceData.date,
      status: attendanceData.status,
    }),
  });
  if (!response.ok) throw new Error('Failed to add/update attendance');
  const data = await response.json();
  return { ...data, id: data._id, studentId: data.student };
};

// --- Teacher Activities ---
export const fetchTeacherActivities = async (teacherId: string, date?: string): Promise<TeacherActivity[]> => {
  const queryParams = new URLSearchParams();
  queryParams.append('teacherId', teacherId);
  if (date) {
    queryParams.append('date', date);
  }
  const response = await fetch(`${API_BASE_URL}/teacheractivities?${queryParams.toString()}`, { headers: getAuthHeaders() });
  if (!response.ok) throw new Error('Failed to fetch teacher activities');
  const data = await response.json();
  return data.map((item: any) => ({ ...item, id: item._id }));
};

export const addTeacherActivity = async (activityData: Omit<TeacherActivity, 'id'>): Promise<TeacherActivity> => {
  const response = await fetch(`${API_BASE_URL}/teacheractivities`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(activityData),
  });
  if (!response.ok) throw new Error('Failed to add teacher activity');
  const data = await response.json();
  return { ...data, id: data._id };
};

export const updateTeacherActivity = async (activityId: string, activityData: Partial<TeacherActivity>): Promise<TeacherActivity> => {
  const response = await fetch(`${API_BASE_URL}/teacheractivities/${activityId}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(activityData),
  });
  if (!response.ok) throw new Error('Failed to update teacher activity');
  const data = await response.json();
  return { ...data, id: data._id };
};

// --- Assignments ---
export const fetchAssignments = async (): Promise<Assignment[]> => {
  const response = await fetch(`${API_BASE_URL}/assignments`, { headers: getAuthHeaders() });
  if (!response.ok) throw new Error('Failed to fetch assignments');
  const data = await response.json();
  return data.map((item: any) => ({ ...item, id: item._id, studentId: item.student._id || item.student }));
};

export const addAssignment = async (assignmentData: Omit<Assignment, 'id'>): Promise<Assignment> => {
  const response = await fetch(`${API_BASE_URL}/assignments`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({
      studentId: assignmentData.studentId, // Ensure studentId is sent
      subject: assignmentData.subject,
      type: assignmentData.type,
      description: assignmentData.description,
      score: assignmentData.score,
      dueDate: assignmentData.dueDate,
      submittedDate: assignmentData.submittedDate,
      isSubmitted: assignmentData.isSubmitted,
      isGraded: assignmentData.isGraded,
    }),
  });
  if (!response.ok) throw new Error('Failed to add assignment');
  const data = await response.json();
  return { ...data, id: data._id, studentId: data.student };
};

export const updateAssignment = async (assignmentId: string, assignmentData: Partial<Assignment>): Promise<Assignment> => {
  const response = await fetch(`${API_BASE_URL}/assignments/${assignmentId}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(assignmentData),
  });
  if (!response.ok) throw new Error('Failed to update assignment');
  const data = await response.json();
  return { ...data, id: data._id, studentId: data.student };
};

// --- Developer Tools API (for resetting/seeding data) ---
export const resetDatabase = async (): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/data/reset`, { method: 'POST', headers: getAuthHeaders() }); // You'd need to create this endpoint
  if (!response.ok) throw new Error('Failed to reset database');
  console.log('Database reset successfully!');
};

export const seedDatabase = async (): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/data/seed`, { method: 'POST', headers: getAuthHeaders() }); // You'd need to create this endpoint
  if (!response.ok) throw new Error('Failed to seed database');
  console.log('Database seeded successfully!');
};