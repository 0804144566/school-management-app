// constants.ts
import { UserRole, User, AttendanceStatus, TimeBlock, AssessmentType } from './types'; // Removed School, Assignment, TeacherActivity, Student, Grade imports as they are no longer mocked here

export const APP_TITLE = 'Sistema de Gestión Escolar';

// Base64 encoded SVG for a generic school logo
export const SCHOOL_LOGO_URL = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5NiIgaGVpZ2h0PSI5NiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjM2I4MmY2Ij48cGF0aCBkPSJNMTEuOTkgMkwxIDZsMTEgNWwxMWEtNS0xMS00em0wIDdjLTMuMzEgMC02LTIuNjktNi02czIuNjktNiA2LTZzNiAyLjY5IDYgNi0yLjY5IDYtNi02em01LjM2LTQuODNMMTcuNTYgMTMsMi40Ny01.XNGLt-4.93-2.25:D1M-4.37+4.83C6.88+6.17+8.18+7+9.74+7.54C7.51+5.98+5+6.68+4.92+8.77+3.59+9.44+2.73+12.34+2.99+13.63C.41+31+.68+86+.91+149L3.18+16.5l1.68-.8slC.6+69c-.7-.9-1.14-2.7-.68-4.03-.01-.06-.01-.12-.01-.17+0-.45+.02-.9+.06-1.34+.07-.07+.14-.14+.22-.21+.28-.08+.57-.14+.88-.18+.06-.1+.1-.21+.15-.32-.43-.87-.41-1.77+.02-2.64+.09-.17+.2-.33+.33-.49+.46-.51+.95-.58+1.45-.13+1.94-.08+.87+.02+1.74+.36+2.54l.77+1.62-1.44+.68-.2-.2-.14-.03-.26-.08-.24-.12-.41-.24-.37-.27-.41-.3-.47-.32-.51-.28-.59-.x5-.58-.w3-.65-.uwz-.59.02-.5.03-.38.07-.26.14-.11.21-.04.27-.02+.42-.01+.62-.01+.83-.02+1.04-.02+1.25-.04+1.16-.1+1.87-.41+2.22-.7L8.28+11.5l1.26+.67+2.33+.95c1.69+.71+2.72+1.35+2.72+2.06v-.3c0-.26-.03-.51-.06-.77h-1.43l-.14-.53c-.15-.57-.18-1.16-.17-1.79l-.07-.51-.2-.58c-.17-.08-.35-.16-.53-.25-1.24-.57-2.18-.88-2.52-1.62-.32-.61-.19-1.42+.15-1.76l.72-1.17l.06-.09+.28-.19+.41-.25+.55-.24+.69-.19+.8-.11+.89-.05+.97+0+1.05+.03+1.12+.08+1.18+.15+1.23+.23+1.24+.31h1.11c.52-.36.s93-.78+1.29-1.23eC.28-.31+.4-.45+.74-.92+.94-1.41a7.017+7.017+0+0+0-7.6-7.72zM12+16.68c-.07+.66-.36+1.26-.77+1.68-.33+.32-.71+.57-1.16+.75l-.23+.09-.58+.21l-.03+.02c-.41+.21-.77+.33-1.1+.36-.52+.04-.74-.18-1.1-.39-1.42-.87-1.94-2.29-.94-3.57l3.76-1.49c1.01-.08+1.72+.4+2.44+.81z"/></svg>';

// Base64 encoded SVG for a default avatar
export const DEFAULT_PROFILE_PICTURE_URL = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5NiIgaGVpZ2h0PSI5NiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjN2Y4YjljIj48cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJzNC40OCAxMCAxMCAxMCAxMC00LjQ4IDEwLTEwUzE3LjUyIDIgMTIgMnptMCAzYzEuNjYgMCAzIDEuMzQgMyAzcy0xLjM0LTMtMy0zLTMtMS4zNC0zLTNzMS4zNC0zIDMtM3ptMCAxNC4yYy0yLjUgMC00LjcxLTEuMjgtNi0zLjIyLjAzLTEuOTkgNC0zLjgzIDYtMy44M3M1Ljk3IDEuODQgNiAzLjgzYy0xLjI5IDEuOTQtMy41IDMuMjItNiAzLjIyeiIvPjwvc3ZnPg==';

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
// This template is still hardcoded for now, as it represents a fixed set of activities.
// In a real app, this might also come from a DB or admin config.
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

// Mock system logs (for Developer Tools) - These are still frontend-only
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

// Mock data for schools (for Developer Tools) - Still frontend-only as there's no backend route for this
export const MOCK_SCHOOLS: { id: string; name: string; address: string; contactEmail: string; status: "Activa" | "Inactiva" | "En Prueba"; }[] = [
  { id: 'SCH001', name: 'Escuela Primaria Modelo', address: 'Calle Ficticia 123, Ciudad A', contactEmail: 'contacto@escuelamodelo.com', status: 'Activa' },
  { id: 'SCH002', name: 'Instituto Tecnológico Avanzado', address: 'Av. Innovación 45, Ciudad B', contactEmail: 'info@ita.edu', status: 'Activa' },
  { id: 'SCH003', name: 'Jardín de Infantes Rayito de Sol', address: 'Paseo de los Niños 78, Ciudad A', contactEmail: 'rayito@jardin.com', status: 'En Prueba' },
  { id: 'SCH004', name: 'Colegio Bilingüe San Marcos', address: 'Ruta Internacional 101, Ciudad C', contactEmail: 'administracion@sanmarcos.org', status: 'Activa' },
];