// types.ts

/**
 * Defines the structure for a student object.
 */
export interface Student {
  id: string;
  name: string;
  gradeLevel: string;
  profilePictureUrl?: string; // New: Optional URL for student's profile picture
}

/**
 * Defines the structure for a grade entry.
 */
export interface Grade {
  id: string;
  studentId: string;
  subject: string;
  score: number;
  date: string; // YYYY-MM-DD format
}

/**
 * Defines the status of attendance.
 */
export enum AttendanceStatus {
  PRESENT = 'Presente',
  ABSENT = 'Ausente',
  LATE = 'Tardanza',
}

/**
 * Defines the structure for an attendance record.
 */
export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD format
  status: AttendanceStatus;
}

/**
 * Defines the available user roles in the application.
 */
export enum UserRole {
  TEACHER = 'TEACHER',
  PARENT = 'PARENT',
  ADMIN = 'ADMIN',
  DEVELOPER = 'DEVELOPER',
}

/**
 * Defines the structure for a user (for authentication).
 */
export interface User {
  username: string;
  password: string;
  role: UserRole;
}

/**
 * Defines the available navigation views.
 */
export enum AppView {
  LOGIN = 'Login', // Initial login view
  MANAGE_GRADES = 'Gestionar Notas',
  MANAGE_ATTENDANCE = 'Gestionar Asistencia',
  MANAGE_STUDENTS = 'Gestionar Estudiantes', // For teachers to manage student profiles
  VIEW_PROGRESS = 'Ver Progreso del Hijo',
  ADMIN_DASHBOARD = 'Dashboard de Administración', // New view for admin
  TEACHER_CHECKLIST = 'Mi Checklist Diario', // New view for teacher's checklist
  GRADE_MANAGER = 'Gestionar Evaluaciones Detalladas', // New view for detailed grade management
  DEVELOPER_TOOLS = 'Herramientas de Desarrollador', // New view for developer
}

/**
 * Defines the time blocks for the teacher's daily checklist.
 */
export enum TimeBlock {
  MORNING_PREP = '06:30 – 07:00',
  CLASS_1 = '07:00 – 07:45',
  CLASS_2 = '07:45 – 08:30',
  CLASS_3 = '08:30 – 09:15',
  CLASS_4 = '09:15 – 10:00',
  RECESS_SUPERVISION = '10:00 – 10:30',
  CLASS_5 = '10:30 – 11:15',
  STUDENT_DISMISSAL_CLOSE = '11:15 – 12:00',
  STUDENT_DISMISSAL_SUPERVISION = '12:00',
  NEXT_DAY_PLANNING_INITIAL = '12:00 – 12:30',
  LUNCH = '12:30 – 13:00',
  PLANNING_PREP = '13:00 – 14:15',
  ADMIN_FOLLOW_UP = '14:15 – 15:00',
  END_OF_DAY_CLOSE = '15:00 – 15:30',
}

/**
 * Defines the structure for a teacher's daily activity checklist item.
 */
export interface TeacherActivity {
  id: string;
  teacherId: string; // To link to a specific teacher
  date: string; // YYYY-MM-DD
  timeBlock: TimeBlock;
  activity: string;
  checked: boolean;
  imageUrl?: string; // New: Optional URL for an image related to the activity
}

/**
 * Defines the types of assessments that can be managed by the teacher.
 */
export enum AssessmentType {
  HOMEWORK = 'Tarea',
  GROUP_WORK = 'Trabajo Grupal',
  EXPOSITION = 'Exposición',
  NOTEBOOK_REVIEW = 'Revisión de Cuaderno',
  BOOK_REVIEW = 'Revisión de Libro',
  SIGNATURE_REVIEW = 'Revisión de Firmas',
}

/**
 * Defines the structure for a detailed assignment or assessment entry.
 */
export interface Assignment {
  id: string;
  studentId: string;
  subject: string; // Added: Subject for the assignment
  type: AssessmentType;
  description: string;
  score: number | null; // Null if not graded yet
  dueDate: string; // YYYY-MM-DD
  submittedDate: string | null; // YYYY-MM-DD, null if not submitted
  isSubmitted: boolean;
  isGraded: boolean; // Derived from score !== null
}

/**
 * Defines the structure for a school using the application.
 * (For Developer Tools view)
 */
export interface School {
  id: string;
  name: string;
  address: string;
  contactEmail: string;
  status: 'Activa' | 'Inactiva' | 'En Prueba';
}