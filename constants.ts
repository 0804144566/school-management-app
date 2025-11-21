// constants.ts
import { UserRole, User, AttendanceStatus, TimeBlock, TeacherActivity, AssessmentType, Assignment, School } from './types';

export const APP_TITLE = 'Sistema de Gestión Escolar';

// Base64 encoded SVG for a generic school logo
export const SCHOOL_LOGO_URL = 'https://picsum.photos/96/96';

// Base64 encoded SVG for a default avatar
export const DEFAULT_PROFILE_PICTURE_URL = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5NiIgaGVpZ2h0PSI5NiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjN2Y4YjljIj48cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJzNC40OCAxMCAxMCAxMCAxMC00LjQ4IDEwLTEwUzE3LjUyIDIgMTIgMnptMCAzYzEuNjYgMCAzIDEuMzQgMyAzcy0xLjM0LTMtMy0zLTMtMS4zNC0zLTNzMS4zNC0zIDMtM3ptMCAxNC4yYy0yLjUgMC00LjcxLTEuMjgtNi0zLjIyLjAzLTEuOTkgNC0zLjgzIDYtMy44M3M1Ljk3IDEuODQgNiAzLjgzYy0xLjI5IDEuOTQtMy41IDMuMjItNiAzLjIyeiIvPjwvc3ZnPg==';

// Placeholder data for initial application state
export const MOCK_STUDENTS = [
  { id: 'S001', name: 'Juan Perez', gradeLevel: '5to Grado', profilePictureUrl: 'https://images.unsplash.com/photo-1594744803329-e58f31de0a55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NjU0MzZ8MHwxfHNlYXJjaHw1OXx8c3R1ZGVudHxlbnwwfHx8fDE3MTcwMzQ4ODJ8MA&ixlib=rb-4.0.3&q=80&w=400' },
  { id: 'S002', name: 'Maria Lopez', gradeLevel: '5to Grado', profilePictureUrl: 'https://images.unsplash.com/photo-1507591060937-fa47466fcd92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NjU0MzZ8MHwxfHNlYXJjaHwxMjJ8fHN0dWRlbnR8ZW58MHx8fHwxNzE3MDM0OTE3fDA&ixlib=rb-4.0.3&q=80&w=400' },
  { id: 'S003', name: 'Carlos Garcia', gradeLevel: '6to Grado', profilePictureUrl: 'https://images.unsplash.com/photo-1499952127937-874251f28b57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NjU0MzZ8MHwxfHNlYXJjaHwxMzJ8fHN0dWRlbnR8ZW58MHx8fHwxNzE3MDM0OTE3fDA&ixlib=rb-403&q=80&w=400' },
  { id: 'S004', name: 'Ana Rodriguez', gradeLevel: '6to Grado', profilePictureUrl: DEFAULT_PROFILE_PICTURE_URL }, // No profile picture set, uses default
  { id: 'S005', name: 'Pedro Martinez', gradeLevel: '7mo Grado' },
  { id: 'S006', name: 'Laura Fernandez', gradeLevel: '7mo Grado', profilePictureUrl: 'https://images.unsplash.com/photo-1597813292497-8d076d33010b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NjU0MzZ8MHwxfHNlYXJjaHwxOTB8fHN0dWRlbnR8ZW58MHx8fHwxNzE3MDM0OTM5fDA&ixlib=rb-4.0.3&q=80&w=400' },
];

export const MOCK_GRADES = [
  { id: 'G001', studentId: 'S001', subject: 'Matemáticas', score: 8, date: '2024-03-10' },
  { id: 'G002', studentId: 'S001', subject: 'Lengua', score: 9, date: '2024-03-12' },
  { id: 'G003', studentId: 'S002', subject: 'Matemáticas', score: 7, date: '2024-03-10' },
  { id: 'G004', studentId: 'S003', subject: 'Ciencias', score: 9, date: '2024-03-15' },
  { id: 'G005', studentId: 'S004', subject: 'Matemáticas', score: 7, date: '2024-03-11' },
  { id: 'G006', studentId: 'S001', subject: 'Historia', score: 8, date: '2024-05-01' },
  { id: 'G007', studentId: 'S001', subject: 'Matemáticas', score: 7, date: '2024-05-20' },
  { id: 'G008', studentId: 'S002', subject: 'Ciencias', score: 8, date: '2024-06-05' },
  { id: 'G009', studentId: 'S003', subject: 'Inglés', score: 9, date: '2024-03-25' },
  { id: 'G010', studentId: 'S004', subject: 'Lengua', score: 6, date: '2024-05-18' },
];

export const MOCK_ATTENDANCE = [
  { id: 'A001', studentId: 'S001', date: '2024-03-10', status: AttendanceStatus.PRESENT },
  { id: 'A002', studentId: 'S001', date: '2024-03-11', status: AttendanceStatus.ABSENT },
  { id: 'A003', studentId: 'S002', date: '2024-03-10', status: AttendanceStatus.PRESENT },
  { id: 'A004', studentId: 'S003', date: '2024-03-15', status: AttendanceStatus.LATE },
  { id: 'A005', studentId: 'S004', date: '2024-03-11', status: AttendanceStatus.PRESENT },
  { id: 'A006', studentId: 'S001', date: '2024-05-01', status: AttendanceStatus.PRESENT },
  { id: 'A007', studentId: 'S002', date: '2024-05-02', status: AttendanceStatus.ABSENT },
  { id: 'A008', studentId: 'S003', date: '2024-05-03', status: AttendanceStatus.PRESENT },
  { id: 'A009', studentId: 'S004', date: '2024-05-04', status: AttendanceStatus.LATE },
];

// User Credentials
export const TEACHER_CREDENTIALS: User = {
  username: 'docente',
  password: 'password',
  role: UserRole.TEACHER,
};

export const PARENT_CREDENTIALS: User = {
  username: 'padre',
  password: 'password',
  role: UserRole.PARENT,
};

export const ADMIN_CREDENTIALS: User = {
  username: 'admin',
  password: 'password',
  role: UserRole.ADMIN,
};

export const DEVELOPER_CREDENTIALS: User = {
  username: 'dev',
  password: 'password',
  role: UserRole.DEVELOPER,
};


// Trimestral dates for calculating averages
export const TRIMESTER_DATES = {
  '1er Trimestre': { start: '2024-01-01', end: '2024-03-31' },
  '2do Trimestre': { start: '2024-04-01', end: '2024-06-30' },
  '3er Trimestre': { start: '2024-07-01', end: '2024-09-30' },
  '4to Trimestre': { start: '2024-10-01', end: '2024-12-31' },
};

// Teacher Checklist Activities - Reorganized based on user's new time block structure
export const TEACHER_CHECKLIST_ACTIVITIES = [
  // Bloque: 06:30 – 07:00 (Preparación Matutina)
  { timeBlock: TimeBlock.MORNING_PREP, activity: '✅ Verificar aula: orden, ventilación, seguridad (no hay riesgos visibles)' },
  { timeBlock: TimeBlock.MORNING_PREP, activity: '✅ Revisar plan del día: objetivo, destreza del pensum, materiales listos' },
  { timeBlock: TimeBlock.MORNING_PREP, activity: '✅ Consultar listas: asistencia, NEAE, incidencias del día anterior' },

  // Bloque: 07:00 – 10:00 (Clases: CLASS_1 a CLASS_4)
  { timeBlock: TimeBlock.CLASS_1, activity: '✅ Iniciar con objetivo explícito y conectar con ejemplos técnicos.' },
  { timeBlock: TimeBlock.CLASS_1, activity: '✅ Registrar participación y señales de comprensión de los estudiantes.' },
  { timeBlock: TimeBlock.CLASS_2, activity: '✅ Usar metodología activa: experimento, caso práctico o debate guiado.' },
  { timeBlock: TimeBlock.CLASS_2, activity: '✅ Integrar valores: responsabilidad, trabajo en equipo y respeto.' },
  { timeBlock: TimeBlock.CLASS_3, activity: '✅ Vincular con ciencia y tecnología. Trabajo en equipos con roles definidos.' },
  { timeBlock: TimeBlock.CLASS_3, activity: '✅ Recoger evidencia breve de aprendizaje (foto, esquema o conclusión).' },
  { timeBlock: TimeBlock.CLASS_4, activity: '✅ Clase práctica o taller (laboratorio, montaje, simulación digital).' },
  { timeBlock: TimeBlock.CLASS_4, activity: '✅ Reforzar normas de seguridad y EPP, manejo de equipos.' },
  { timeBlock: TimeBlock.CLASS_4, activity: '✅ Cierre metacognitivo: "¿Qué aprendimos hoy? ¿Qué dudas nos quedan?".' },
  
  // Bloque: 10:00 – 10:30 (Supervisión Recreo)
  { timeBlock: TimeBlock.RECESS_SUPERVISION, activity: '✅ Cumplir turno asignado (patio, pasillo) y vigilar conductas de riesgo.' },
  { timeBlock: TimeBlock.RECESS_SUPERVISION, activity: '✅ Aplicar protocolo de incidentes si ocurre algo (reporte inmediato).' },
  { timeBlock: TimeBlock.RECESS_SUPERVISION, activity: '✅ Mantener actitud calmada, firme y de servicio durante el recreo.' },

  // Bloque: 10:30 – 12:00 (Clases y Cierre)
  { timeBlock: TimeBlock.CLASS_5, activity: '✅ Refuerzo diferenciado o profundización (grupos flexibles).' },
  { timeBlock: TimeBlock.CLASS_5, activity: '✅ Proyecto interdisciplinario y evaluación formativa (rúbrica rápida).' },
  { timeBlock: TimeBlock.STUDENT_DISMISSAL_CLOSE, activity: '✅ Resumen del día y conexión con la próxima clase.' },
  { timeBlock: TimeBlock.STUDENT_DISMISSAL_CLOSE, activity: '✅ Entregar tarea con instrucciones claras y escritas.' },
  { timeBlock: TimeBlock.STUDENT_DISMISSAL_CLOSE, activity: '✅ Organizar aula: sillas, materiales, apagar equipos.' },
  { timeBlock: TimeBlock.STUDENT_DISMISSAL_CLOSE, activity: '✅ Verificar que ningún estudiante quede solo en el aula.' },

  // Bloque: 12:00 – 12:30 (Supervisión Entrega de Niños)
  { timeBlock: TimeBlock.STUDENT_DISMISSAL_SUPERVISION, activity: '✅ Supervisar salida de estudiantes según protocolo (transporte, tutores).' },
  { timeBlock: TimeBlock.STUDENT_DISMISSAL_SUPERVISION, activity: '✅ Confirmar que todos los estudiantes salieron bajo responsabilidad definida.' },

  // Bloque: 12:30 – 13:00 (Almuerzo)
  { timeBlock: TimeBlock.LUNCH, activity: '✅ Tiempo de desconexión real y priorizar bienestar personal.' },
  { timeBlock: TimeBlock.LUNCH, activity: '✅ Evitar trabajo no urgente durante el almuerzo para recargar energías.' },

  // Bloque: 13:00 – 15:30 (Planificación y Cierre Administrativo)
  { timeBlock: TimeBlock.NEXT_DAY_PLANNING_INITIAL, activity: '✅ Revisar avance vs. planificación anual y definir objetivo del día siguiente.' },
  { timeBlock: TimeBlock.NEXT_DAY_PLANNING_INITIAL, activity: '✅ Listar materiales y recursos necesarios para la próxima clase.' },
  { timeBlock: TimeBlock.PLANNING_PREP, activity: '✅ Diseñar secuencia didáctica (inicio, desarrollo, cierre) de la próxima clase.' },
  { timeBlock: TimeBlock.PLANNING_PREP, activity: '✅ Preparar guías, copias, kits, presentaciones y ajustar según retroalimentación.' },
  { timeBlock: TimeBlock.ADMIN_FOLLOW_UP, activity: '✅ Actualizar diario de clase, registro de incidencias y calificar selectivamente.' },
  { timeBlock: TimeBlock.ADMIN_FOLLOW_UP, activity: '✅ Preparar informes breves o insumos para el consejo de curso.' },
  { timeBlock: TimeBlock.END_OF_DAY_CLOSE, activity: '✅ Verificar aula: cerrar ventanas, apagar luces/equipos, asegurar materiales.' },
  { timeBlock: TimeBlock.END_OF_DAY_CLOSE, activity: '✅ Entregar llaves o reporte si corresponde (turno rotativo).' },
  { timeBlock: TimeBlock.END_OF_DAY_CLOSE, activity: '✅ Autoevaluación breve: ¿Hoy actué con eficiencia, calidad y compromiso?' },
];

// Mock data for teacher activities - This would typically come from a backend or be generated dynamically
export const MOCK_TEACHER_ACTIVITIES: TeacherActivity[] = [
  { id: 'TCA001', teacherId: 'docente', date: '2024-06-10', timeBlock: TimeBlock.MORNING_PREP, activity: '✅ Verificar aula: orden, ventilación, seguridad (no hay riesgos visibles)', checked: true },
  { id: 'TCA002', teacherId: 'docente', date: '2024-06-10', timeBlock: TimeBlock.CLASS_1, activity: '✅ Iniciar con objetivo explícito y conectar con ejemplos técnicos.', checked: true },
  { id: 'TCA003', teacherId: 'docente', date: '2024-06-10', timeBlock: TimeBlock.RECESS_SUPERVISION, activity: '✅ Cumplir turno asignado (patio, pasillo) y vigilar conductas de riesgo.', checked: false },
  { id: 'TCA004', teacherId: 'docente', date: '2024-06-11', timeBlock: TimeBlock.MORNING_PREP, activity: '✅ Revisar plan del día: objetivo, destreza del pensum, materiales listos', checked: true },
];

export const MOCK_ASSIGNMENTS: Assignment[] = [
  { id: 'ASG001', studentId: 'S001', subject: 'Matemáticas', type: AssessmentType.HOMEWORK, description: 'Tarea #1: Ecuaciones lineales', score: 9, dueDate: '2024-06-01', submittedDate: '2024-05-30', isSubmitted: true, isGraded: true },
  { id: 'ASG002', studentId: 'S001', subject: 'Matemáticas', type: AssessmentType.HOMEWORK, description: 'Tarea #2: Fracciones', score: null, dueDate: '2024-06-15', submittedDate: null, isSubmitted: false, isGraded: false },
  { id: 'ASG003', studentId: 'S002', subject: 'Ciencias Sociales', type: AssessmentType.GROUP_WORK, description: 'Proyecto: Impacto ambiental', score: 8, dueDate: '2024-06-10', submittedDate: '2024-06-09', isSubmitted: true, isGraded: true },
  { id: 'ASG004', studentId: 'S003', subject: 'Historia', type: AssessmentType.EXPOSITION, description: 'Exposición: Historia Universal', score: 7, dueDate: '2024-05-25', submittedDate: '2024-05-25', isSubmitted: true, isGraded: true },
  { id: 'ASG005', studentId: 'S001', subject: 'Lengua', type: AssessmentType.NOTEBOOK_REVIEW, description: 'Revisión Cuaderno Unidad 1', score: 10, dueDate: '2024-04-15', submittedDate: '2024-04-15', isSubmitted: true, isGraded: true },
  { id: 'ASG006', studentId: 'S004', subject: 'Lengua', type: AssessmentType.HOMEWORK, description: 'Tarea #1: Gramática', score: null, dueDate: '2024-06-01', submittedDate: null, isSubmitted: false, isGraded: false },
  { id: 'ASG007', studentId: 'S005', subject: 'Ciencias Naturales', type: AssessmentType.GROUP_WORK, description: 'Debate: Energías Renovables', score: null, dueDate: '2024-06-20', submittedDate: null, isSubmitted: false, isGraded: false },
  { id: 'ASG008', studentId: 'S001', subject: 'Matemáticas', type: AssessmentType.HOMEWORK, description: 'Tarea #3: Geometría Básica', score: null, dueDate: '2024-06-05', submittedDate: '2024-06-05', isSubmitted: true, isGraded: false }, // Submitted but not graded
  { id: 'ASG009', studentId: 'S002', subject: 'Educación Física', type: AssessmentType.SIGNATURE_REVIEW, description: 'Firmas participación Clase 1-5', score: 5, dueDate: '2024-06-07', submittedDate: '2024-06-07', isSubmitted: true, isGraded: true },
  { id: 'ASG010', studentId: 'S003', subject: 'Lengua', type: AssessmentType.BOOK_REVIEW, description: 'Revisión Libro "Don Quijote"', score: null, dueDate: '2024-07-01', submittedDate: null, isSubmitted: false, isGraded: false },
  { id: 'ASG011', studentId: 'S004', subject: 'Lengua', type: AssessmentType.HOMEWORK, description: 'Tarea #2: Ortografía', score: null, dueDate: '2024-06-10', submittedDate: null, isSubmitted: false, isGraded: false }, // Past due, not submitted
];

// Mock data for schools (for Developer Tools)
export const MOCK_SCHOOLS: School[] = [
  { id: 'SCH001', name: 'Escuela Primaria Modelo', address: 'Calle Ficticia 123, Ciudad A', contactEmail: 'contacto@escuelamodelo.com', status: 'Activa' },
  { id: 'SCH002', name: 'Instituto Tecnológico Avanzado', address: 'Av. Innovación 45, Ciudad B', contactEmail: 'info@ita.edu', status: 'Activa' },
  { id: 'SCH003', name: 'Jardín de Infantes Rayito de Sol', address: 'Paseo de los Niños 78, Ciudad A', contactEmail: 'rayito@jardin.com', status: 'En Prueba' },
  { id: 'SCH004', name: 'Colegio Bilingüe San Marcos', address: 'Ruta Internacional 101, Ciudad C', contactEmail: 'administracion@sanmarcos.org', status: 'Activa' },
];

// Mock system logs (for Developer Tools)
export const MOCK_LOGS: string[] = [
  '2024-06-12 10:00:00 [INFO] Aplicación iniciada correctamente.',
  '2024-06-12 10:05:15 [DEBUG] Usuario "docente" inició sesión desde IP: 192.168.1.10.',
  '2024-06-12 10:10:30 [INFO] Nota G011 añadida para estudiante S001.',
  '2024-06-12 10:15:45 [WARN] Intento de acceso fallido para usuario "admin" desde IP: 192.168.1.50.',
  '2024-06-12 10:20:00 [INFO] Asistencia A010 registrada para estudiante S002.',
  '2024-06-12 10:30:00 [DEBUG] Usuario "padre" inició sesión desde IP: 10.0.0.5.',
  '2024-06-12 10:45:00 [ERROR] Fallo al cargar imagen de perfil para S005: Formato no soportado.',
  '2024-06-12 11:00:00 [INFO] Checklist de actividades guardado para docente "docente" fecha 2024-06-12.',
  '2024-06-12 11:05:00 [INFO] Evaluación ASG012 añadida para estudiante S003.',
  '2024-06-12 11:10:00 [DEBUG] Cálculo de promedios trimestrales ejecutado en AdminDashboard.',
];