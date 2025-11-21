// backend/data/seed.js
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('../config/db');
const Student = require('../models/Student');
const Grade = require('../models/Grade');
const Attendance = require('../models/Attendance');
const TeacherActivity = require('../models/TeacherActivity');
const Assignment = require('../models/Assignment');

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '../.env') });

// Connect to DB
connectDB();

// --- MOCK DATA (Copy from your constants.ts and adapt) ---
// Adapt MOCK_STUDENTS to remove ID as MongoDB generates _id
const mockStudentsData = [
    { name: 'Juan Perez', gradeLevel: '5to Grado', profilePictureUrl: 'https://images.unsplash.com/photo-1594744803329-e58f31de0a55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NjU0MzZ8MHwxfHNlYXJjaHw1OXx8c3R1ZGVudHxlbnwwfHx8fDE3MTcwMzQ4ODJ8MA&ixlib=rb-4.0.3&q=80&w=400' },
    { name: 'Maria Lopez', gradeLevel: '5to Grado', profilePictureUrl: 'https://images.unsplash.com/photo-1507591060937-fa47466fcd92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NjU0MzZ8MHwxfHNlYXJjaHwxMjJ8fHN0dWRlbnR8ZW58MHx8fHwxNzE3MDM0OTE3fDA&ixlib=rb-4.0.3&q=80&w=400' },
    { name: 'Carlos Garcia', gradeLevel: '6to Grado', profilePictureUrl: 'https://images.unsplash.com/photo-1499952127937-874251f28b57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NjU0MzZ8MHwxfHNlYXJjaHwxMzJ8fHN0dWRlbnR8ZW58MHx8fHwxNzE3MDM0OTE3fDA&ixlib=rb-403&q=80&w=400' },
    { name: 'Ana Rodriguez', gradeLevel: '6to Grado', profilePictureUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5NiIgaGVpZ2h0PSI5NiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjN2Y4YjljIj48cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJzNC40OCAxMCAxMCAxMCAxMC00LjQ4IDEwLTEwUzE3LjUyIDIgMTIgMnptMCAzYzEuNjYgMCAzIDEuMzQgMyAzcy0xLjM0LTMtMy0zLTMtMS4zNC0zLTNzMS4zNC0zIDMtM3ptMCAxNC4yYy0yLjUgMC00LjcxLTEuMjgtNi0zLjIyLjAzLTEuOTkgNC0zLjgzIDYtMy44M3M1Ljk3IDEuODQgNiAzLjgzYy0xLjI5IDEuOTQtMy41IDMuMjItNiAzLjIyeiIvPjwvc3ZnPg==' }, // DEFAULT_PROFILE_PICTURE_URL
    { name: 'Pedro Martinez', gradeLevel: '7mo Grado' },
    { name: 'Laura Fernandez', gradeLevel: '7mo Grado', profilePictureUrl: 'https://images.unsplash.com/photo-1597813292497-8d076d33010b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NjU0MzZ8MHwxfHNlYXJjaHwxOTB8fHN0dWRlbnR8ZW58MHx8fHwxNzE3MDM0OTM5fDA&ixlib=rb-4.0.3&q=80&w=400' },
];

const mockGradesData = [
    // These will be linked to actual student IDs after students are imported
    { studentName: 'Juan Perez', subject: 'Matemáticas', score: 8, date: '2024-03-10' },
    { studentName: 'Juan Perez', subject: 'Lengua', score: 9, date: '2024-03-12' },
    { studentName: 'Maria Lopez', subject: 'Matemáticas', score: 7, date: '2024-03-10' },
    { studentName: 'Carlos Garcia', subject: 'Ciencias', score: 9, date: '2024-03-15' },
    { studentName: 'Ana Rodriguez', subject: 'Matemáticas', score: 7, date: '2024-03-11' },
    { studentName: 'Juan Perez', subject: 'Historia', score: 8, date: '2024-05-01' },
    { studentName: 'Juan Perez', subject: 'Matemáticas', score: 7, date: '2024-05-20' },
    { studentName: 'Maria Lopez', subject: 'Ciencias', score: 8, date: '2024-06-05' },
    { studentName: 'Carlos Garcia', subject: 'Inglés', score: 9, date: '2024-03-25' },
    { studentName: 'Ana Rodriguez', subject: 'Lengua', score: 6, date: '2024-05-18' },
];

const mockAttendanceData = [
    { studentName: 'Juan Perez', date: '2024-03-10', status: 'Presente' },
    { studentName: 'Juan Perez', date: '2024-03-11', status: 'Ausente' },
    { studentName: 'Maria Lopez', date: '2024-03-10', status: 'Presente' },
    { studentName: 'Carlos Garcia', date: '2024-03-15', status: 'Tardanza' },
    { studentName: 'Ana Rodriguez', date: '2024-03-11', status: 'Presente' },
    { studentName: 'Juan Perez', date: '2024-05-01', status: 'Presente' },
    { studentName: 'Maria Lopez', date: '2024-05-02', status: 'Ausente' },
    { studentName: 'Carlos Garcia', date: '2024-05-03', status: 'Presente' },
    { studentName: 'Ana Rodriguez', date: '2024-05-04', status: 'Tardanza' },
];

const mockTeacherActivitiesData = [
  { teacherId: 'docente', date: '2024-06-10', timeBlock: '06:30 – 07:00', activity: '✅ Verificar aula: orden, ventilación, seguridad (no hay riesgos visibles)', checked: true },
  { teacherId: 'docente', date: '2024-06-10', timeBlock: '07:00 – 07:45', activity: '✅ Iniciar con objetivo explícito y conectar con ejemplos técnicos.', checked: true },
  { teacherId: 'docente', date: '2024-06-10', timeBlock: '10:00 – 10:30', activity: '✅ Cumplir turno asignado (patio, pasillo) y vigilar conductas de riesgo.', checked: false },
  { teacherId: 'docente', date: '2024-06-11', timeBlock: '06:30 – 07:00', activity: '✅ Revisar plan del día: objetivo, destreza del pensum, materiales listos', checked: true },
];

const mockAssignmentsData = [
    { studentName: 'Juan Perez', subject: 'Matemáticas', type: 'Tarea', description: 'Tarea #1: Ecuaciones lineales', score: 9, dueDate: '2024-06-01', submittedDate: '2024-05-30', isSubmitted: true, isGraded: true },
    { studentName: 'Juan Perez', subject: 'Matemáticas', type: 'Tarea', description: 'Tarea #2: Fracciones', score: null, dueDate: '2024-06-15', submittedDate: null, isSubmitted: false, isGraded: false },
    { studentName: 'Maria Lopez', subject: 'Ciencias Sociales', type: 'Trabajo Grupal', description: 'Proyecto: Impacto ambiental', score: 8, dueDate: '2024-06-10', submittedDate: '2024-06-09', isSubmitted: true, isGraded: true },
    { studentName: 'Carlos Garcia', subject: 'Historia', type: 'Exposición', description: 'Exposición: Historia Universal', score: 7, dueDate: '2024-05-25', submittedDate: '2024-05-25', isSubmitted: true, isGraded: true },
    { studentName: 'Juan Perez', subject: 'Lengua', type: 'Revisión de Cuaderno', description: 'Revisión Cuaderno Unidad 1', score: 10, dueDate: '2024-04-15', submittedDate: '2024-04-15', isSubmitted: true, isGraded: true },
    { studentName: 'Ana Rodriguez', subject: 'Lengua', type: 'Tarea', description: 'Tarea #1: Gramática', score: null, dueDate: '2024-06-01', submittedDate: null, isSubmitted: false, isGraded: false },
    { studentName: 'Pedro Martinez', subject: 'Ciencias Naturales', type: 'Trabajo Grupal', description: 'Debate: Energías Renovables', score: null, dueDate: '2024-06-20', submittedDate: null, isSubmitted: false, isGraded: false },
    { studentName: 'Juan Perez', subject: 'Matemáticas', type: 'Tarea', description: 'Tarea #3: Geometría Básica', score: null, dueDate: '2024-06-05', submittedDate: '2024-06-05', isSubmitted: true, isGraded: false },
    { studentName: 'Maria Lopez', subject: 'Educación Física', type: 'Revisión de Firmas', description: 'Firmas participación Clase 1-5', score: 5, dueDate: '2024-06-07', submittedDate: '2024-06-07', isSubmitted: true, isGraded: true },
    { studentName: 'Carlos Garcia', subject: 'Lengua', type: 'Revisión de Libro', description: 'Revisión Libro "Don Quijote"', score: null, dueDate: '2024-07-01', submittedDate: null, isSubmitted: false, isGraded: false },
    { studentName: 'Ana Rodriguez', subject: 'Lengua', type: 'Tarea', description: 'Tarea #2: Ortografía', score: null, dueDate: '2024-06-10', submittedDate: null, isSubmitted: false, isGraded: false },
];
// --- END MOCK DATA ---


const importData = async () => {
  try {
    // Clear existing data
    await Student.deleteMany();
    await Grade.deleteMany();
    await Attendance.deleteMany();
    await TeacherActivity.deleteMany();
    await Assignment.deleteMany();

    console.log('Existing data cleared!');

    // Import Students
    const createdStudents = await Student.insertMany(mockStudentsData);
    const studentMap = new Map(createdStudents.map(s => [s.name, s._id]));

    // Import Grades
    const gradesWithStudentIds = mockGradesData.map(grade => ({
      ...grade,
      student: studentMap.get(grade.studentName),
    }));
    await Grade.insertMany(gradesWithStudentIds);

    // Import Attendance
    const attendanceWithStudentIds = mockAttendanceData.map(attendance => ({
      ...attendance,
      student: studentMap.get(attendance.studentName),
    }));
    await Attendance.insertMany(attendanceWithStudentIds);

    // Import Teacher Activities
    await TeacherActivity.insertMany(mockTeacherActivitiesData);

    // Import Assignments
    const assignmentsWithStudentIds = mockAssignmentsData.map(assignment => ({
      ...assignment,
      student: studentMap.get(assignment.studentName),
    }));
    await Assignment.insertMany(assignmentsWithStudentIds);


    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Student.deleteMany();
    await Grade.deleteMany();
    await Attendance.deleteMany();
    await TeacherActivity.deleteMany();
    await Assignment.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

// Check command line arguments to determine if importing or destroying
if (process.argv[2] === '-d') {
  destroyData();
} else if (process.argv[2] === '-i') { // Add -i for import
  importData();
} else {
    console.log("Usage: node data/seed.js [-d for destroy | -i for import]");
    process.exit(1);
}