import { create } from 'zustand';
import { Student, Grade, AttendanceRecord, TeacherActivity, Assignment, UserRole, AssessmentType, TimeBlock } from '../types';
import {
  fetchStudents, addStudent, addGrade, fetchGrades, fetchAttendance, addOrUpdateAttendance,
  fetchTeacherActivities, addTeacherActivity, updateTeacherActivity,
  fetchAssignments, addAssignment, updateAssignment, updateStudentProfilePicture,
  resetDatabase, seedDatabase, login, register
} from './utils/api';
import { decodeJwt, isTokenExpired } from './utils/authUtils'; // Import auth utilities

const storedToken = localStorage.getItem('token');
let initialUserRole: UserRole | null = null;

if (storedToken && !isTokenExpired(storedToken)) {
  const decoded = decodeJwt(storedToken);
  if (decoded) {
    initialUserRole = decoded.role;
  }
} else if (storedToken && isTokenExpired(storedToken)) {
  localStorage.removeItem('token'); // Clear expired token
}

interface AppState {
  token: string | null;
  loggedInUserRole: UserRole | null;
  isDataLoaded: boolean; // Flag to prevent multiple data loads
  students: Student[];
  grades: Grade[];
  attendance: AttendanceRecord[];
  teacherActivities: TeacherActivity[];
  assignments: Assignment[];
  
  setToken: (token: string | null) => void;
  setLoggedInUserRole: (role: UserRole | null) => void;
  
  loadAllData: () => Promise<void>;
  handleLogin: (credentials: any) => Promise<void>;
  handleRegister: (credentials: any) => Promise<void>;
  handleLogout: () => void;
  handleAddStudent: (newStudentData: { name: string; gradeLevel: string; profilePictureUrl?: string }) => Promise<void>;
  handleAddGrade: (newGradeData: Omit<Grade, 'id'>) => Promise<void>;
  handleAddAttendance: (newAttendanceData: Omit<AttendanceRecord, 'id'>) => Promise<void>;
  handleUpdateStudentProfilePicture: (studentId: string, profilePictureUrl: string | undefined) => Promise<void>;
  handleUpdateTeacherActivities: (activitiesToUpdate: TeacherActivity[]) => Promise<void>;
  handleAddOrUpdateAssignment: (assignment: Assignment) => Promise<void>;
  resetAndSeedDatabase: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  token: storedToken,
  loggedInUserRole: initialUserRole,
  isDataLoaded: false, // Initialize the flag
  students: [],
  grades: [],
  attendance: [],
  teacherActivities: [],
  assignments: [],

  setToken: (token) => {
    set({ token });
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  },
  setLoggedInUserRole: (role) => set({ loggedInUserRole: role }),

  loadAllData: async () => {
    if (get().isDataLoaded) return; // Do not load data if it's already loaded

    const { token } = get();
    if (token) {
      try {
        const [
          fetchedStudents,
          fetchedGrades,
          fetchedAttendance,
          fetchedAssignments,
        ] = await Promise.all([
          fetchStudents(),
          fetchGrades(),
          fetchAttendance(),
          fetchAssignments(),
        ]);

        let fetchedTeacherActivities: TeacherActivity[] = [];
        const decodedToken = decodeJwt(token);
        if (decodedToken && decodedToken.role === UserRole.TEACHER) {
          fetchedTeacherActivities = await fetchTeacherActivities(decodedToken.id);
        }

        set({
          students: fetchedStudents,
          grades: fetchedGrades,
          attendance: fetchedAttendance,
          assignments: fetchedAssignments,
          teacherActivities: fetchedTeacherActivities,
          isDataLoaded: true, // Set the flag to true after loading
        });

        console.log("All data loaded from backend.");
      } catch (error) {
        console.error("Failed to load data:", error);
        alert("Hubo un error al cargar los datos desde el servidor. Por favor, intente de nuevo más tarde.");
        get().handleLogout();
      }
    }
  },

  handleLogin: async (credentials) => {
    try {
      const data = await login(credentials);
      get().setToken(data.token);
      get().setLoggedInUserRole(data.role as UserRole);

    } catch (error) {
      console.error("Failed to login:", error);
      alert("Hubo un error al iniciar sesión.");
      throw error;
    }
  },

  handleRegister: async (credentials: { username: string; password: string; name: string; email: string; phone?: string }) => {
    try {
      const data = await register(credentials);
      console.log("User registered successfully:", data);
    } catch (error) {
      console.error("Failed to register:", error);
      alert("Hubo un error al registrar el usuario.");
      throw error;
    }
  },

  handleLogout: () => {
    get().setToken(null);
    get().setLoggedInUserRole(null);
    set({
      students: [],
      grades: [],
      attendance: [],
      teacherActivities: [],
      assignments: [],
      isDataLoaded: false, // Reset the flag on logout
    });
  },

  handleAddStudent: async (newStudentData) => {
    try {
      const addedStudent = await addStudent(newStudentData);
      set((state) => ({ students: [...state.students, addedStudent] }));
      alert('¡Estudiante añadido con éxito!');
    } catch (error) {
      console.error("Failed to add student:", error);
      alert("Hubo un error al añadir el estudiante.");
    }
  },

  handleAddGrade: async (newGradeData) => {
    try {
      const addedGrade = await addGrade(newGradeData);
      set((state) => ({ grades: [...state.grades, addedGrade] }));
      alert('Nota añadida con éxito!');
    } catch (error) {
      console.error("Failed to add grade:", error);
      alert("Hubo un error al añadir la nota.");
    }
  },

  handleAddAttendance: async (newAttendanceData) => {
    try {
      const updatedRecord = await addOrUpdateAttendance(newAttendanceData);
      set((state) => {
        const existingIndex = state.attendance.findIndex(
          (record) => record.id === updatedRecord.id
        );
        if (existingIndex !== -1) {
          return {
            attendance: state.attendance.map((record, index) =>
              index === existingIndex ? updatedRecord : record
            ),
          };
        } else {
          return { attendance: [...state.attendance, updatedRecord] };
        }
      });
      alert('Asistencia registrada/actualizada con éxito!');
    } catch (error) {
      console.error("Failed to add/update attendance:", error);
      alert("Hubo un error al registrar/actualizar la asistencia.");
    }
  },

  handleUpdateStudentProfilePicture: async (studentId, profilePictureUrl) => {
    try {
      const updatedStudent = await updateStudentProfilePicture(studentId, profilePictureUrl);
      set((state) => ({
        students: state.students.map((student) =>
          student.id === updatedStudent.id ? updatedStudent : student
        ),
      }));
      alert(`Foto de perfil de ${updatedStudent.name} actualizada con éxito.`);
    } catch (error) {
      console.error("Failed to update student profile picture:", error);
      alert("Hubo un error al actualizar la foto de perfil.");
    }
  },

  handleUpdateTeacherActivities: async (activitiesToUpdate) => {
    try {
      const updatedList: TeacherActivity[] = [];
      for (const activity of activitiesToUpdate) {
        let resultActivity: TeacherActivity;
        if (activity.id.startsWith('TEMP-')) {
          const { id, ...activityDataWithoutId } = activity;
          resultActivity = await addTeacherActivity(activityDataWithoutId);
        } else {
          resultActivity = await updateTeacherActivity(activity.id, activity);
        }
        updatedList.push(resultActivity);
      }
      set((state) => {
        const newActivitiesMap = new Map(state.teacherActivities.map(a => [a.id, a]));
        updatedList.forEach(ua => newActivitiesMap.set(ua.id, ua));
        return { teacherActivities: Array.from(newActivitiesMap.values()) };
      });
      alert('Actividades del checklist actualizadas con éxito!');
    } catch (error) {
      console.error("Failed to update teacher activities:", error);
      alert("Hubo un error al actualizar las actividades del checklist.");
    }
  },

  handleAddOrUpdateAssignment: async (assignment) => {
    try {
      let resultAssignment: Assignment;
      if (assignment.id.startsWith('ASG-')) {
        const { id, ...assignmentDataWithoutId } = assignment;
        resultAssignment = await addAssignment(assignmentDataWithoutId);
      } else {
        resultAssignment = await updateAssignment(assignment.id, assignment);
      }
      set((state) => {
        const existingIndex = state.assignments.findIndex(a => a.id === resultAssignment.id);
        if (existingIndex !== -1) {
          return {
            assignments: state.assignments.map((a, index) =>
              index === existingIndex ? resultAssignment : a
            ),
          };
        } else {
          return { assignments: [...state.assignments, resultAssignment] };
        }
      });
      alert('Evaluación añadida/actualizada con éxito.');
    } catch (error) {
      console.error("Failed to add/update assignment:", error);
      alert("Hubo un error al añadir/actualizar la evaluación.");
    }
  },

  resetAndSeedDatabase: async () => {
    try {
      await resetDatabase();
      await seedDatabase();
      await get().loadAllData(); // Reload all data after reset and seed
      alert('Todos los datos han sido reseteados y recargados desde la semilla inicial.');
    } catch (error) {
      console.error("Failed to reset/seed data:", error);
      alert("Hubo un error al resetear o cargar los datos iniciales.");
    }
  },
}));
