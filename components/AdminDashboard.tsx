// components/AdminDashboard.tsx
import React, { useMemo, useState } from 'react';
import { Student, Grade, AttendanceRecord, TeacherActivity, TimeBlock, Assignment } from '../types';
import { DEFAULT_PROFILE_PICTURE_URL, TRIMESTER_DATES, TEACHER_CHECKLIST_ACTIVITIES, TEACHER_CREDENTIALS } from '../constants';
import { getAssignmentProgress } from '../src/utils/assignmentUtils'; // Import the utility function

interface AdminDashboardProps {
  students: Student[];
  grades: Grade[];
  attendance: AttendanceRecord[];
  teacherActivities: TeacherActivity[]; // New prop to receive teacher activities
  assignments: Assignment[]; // Add assignments prop to AdminDashboardProps
}

/**
 * `AdminDashboard` component for the Administrator/Rector.
 * Displays an overview of all students, including their profile pictures,
 * grade levels, trimester average grades, and attendance summaries.
 * Now includes a tabbed interface to also view teacher checklist progress.
 * @param {AdminDashboardProps} props - The props for the AdminDashboard component.
 * @param {Student[]} props.students - An array of all student objects.
 * @param {Grade[]} props.grades - An array of all grade records.
 * @param {AttendanceRecord[]} props.attendance - An array of all attendance records.
 * @param {TeacherActivity[]} props.teacherActivities - An array of all teacher activity records.
 * @param {Assignment[]} props.assignments - An array of all detailed assignment records.
 */
const AdminDashboard: React.FC<AdminDashboardProps> = ({ students, grades, attendance, teacherActivities, assignments }) => {
  const [activeTab, setActiveTab] = useState<'students' | 'teachersChecklist'>('students');
  const [selectedChecklistDate, setSelectedChecklistDate] = useState<string>(new Date().toISOString().split('T')[0]);


  const studentData = useMemo(() => {
    return students.map(student => {
      const studentGrades = grades.filter(grade => grade.studentId === student.id);
      const studentAttendance = attendance.filter(record => record.studentId === student.id);
      const studentAssignmentProgress = getAssignmentProgress(student.id, assignments); // Use utility

      const trimesterAverages: { [key: string]: string } = {};
      for (const trimesterName in TRIMESTER_DATES) {
        const { start, end } = TRIMESTER_DATES[trimesterName as keyof typeof TRIMESTER_DATES];
        const trimesterGrades = studentGrades.filter(grade =>
          grade.date >= start && grade.date <= end
        );
        const totalScore = trimesterGrades.reduce((sum, grade) => sum + grade.score, 0);
        trimesterAverages[trimesterName] = trimesterGrades.length > 0
          ? (totalScore / trimesterGrades.length).toFixed(2)
          : 'N/A';
      }

      const presentCount = studentAttendance.filter(rec => rec.status === 'Presente').length;
      const absentCount = studentAttendance.filter(rec => rec.status === 'Ausente').length;
      const lateCount = studentAttendance.filter(rec => rec.status === 'Tardanza').length;
      const totalDays = studentAttendance.length;

      const attendanceSummary = totalDays > 0
        ? `P: ${presentCount}, A: ${absentCount}, T: ${lateCount}`
        : 'Sin datos';

      // Concise assignment summary for the table
      const assignmentSummary = `Tareas: ${studentAssignmentProgress.homework.submitted}/${studentAssignmentProgress.homework.total} (${studentAssignmentProgress.homework.overdueNotSubmitted} vencidas)`;


      return {
        ...student,
        trimesterAverages,
        attendanceSummary,
        assignmentSummary, // Add assignment summary
      };
    });
  }, [students, grades, attendance, assignments]); // Add assignments to dependencies

  const teacherChecklistSummary = useMemo(() => {
    // For simplicity, we'll assume only one teacher for now based on TEACHER_CREDENTIALS
    // In a real app, you'd iterate over all registered teachers
    const teacherId = TEACHER_CREDENTIALS.username; // Use username as ID for mock
    const teacherName = TEACHER_CREDENTIALS.role; // Display "Docente" as role name

    const dailyActivities = teacherActivities.filter(
      (activity) => activity.teacherId === teacherId && activity.date === selectedChecklistDate
    );

    const completedActivities = dailyActivities.filter((activity) => activity.checked).length;
    
    // Total possible activities for the day (from template)
    const totalPossibleActivities = TEACHER_CHECKLIST_ACTIVITIES.length;
    
    const completionPercentage = totalPossibleActivities > 0
      ? (completedActivities / totalPossibleActivities) * 100
      : 0;

    return {
      teacherId,
      teacherName,
      completedActivities,
      totalPossibleActivities,
      completionPercentage: completionPercentage.toFixed(2),
    };
  }, [teacherActivities, selectedChecklistDate]); // Dependencies for memoization

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-6 text-gray-800">Dashboard de Administración</h2>

      <div className="mb-4 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('students')}
            className={`${
              activeTab === 'students'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
            } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm`}
            aria-current={activeTab === 'students' ? 'page' : undefined}
          >
            Estudiantes
          </button>
          <button
            onClick={() => setActiveTab('teachersChecklist')}
            className={`${
              activeTab === 'teachersChecklist'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
            } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm`}
            aria-current={activeTab === 'teachersChecklist' ? 'page' : undefined}
          >
            Checklist de Profesores
          </button>
        </nav>
      </div>

      {activeTab === 'students' && (
        <div className="overflow-x-auto">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Resumen de Estudiantes</h3>
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Foto</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Nombre</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Grado</th>
                {Object.keys(TRIMESTER_DATES).map(trimester => (
                  <th key={trimester} className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Prom. {trimester}
                  </th>
                ))}
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Asistencia (P/A/T)</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Progreso Evaluaciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {studentData.map(student => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-700">
                    <img
                      src={student.profilePictureUrl || DEFAULT_PROFILE_PICTURE_URL}
                      alt={`Foto de perfil de ${student.name}`}
                      className="w-10 h-10 rounded-full object-cover border border-gray-300"
                    />
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700 font-medium">{student.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{student.gradeLevel}</td>
                  {Object.keys(TRIMESTER_DATES).map(trimester => (
                    <td key={`${student.id}-${trimester}`} className="py-3 px-4 text-sm text-gray-700">
                      {student.trimesterAverages[trimester]}
                    </td>
                  ))}
                  <td className="py-3 px-4 text-sm text-gray-700">{student.attendanceSummary}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{student.assignmentSummary}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {studentData.length === 0 && (
            <p className="mt-4 text-gray-600 text-center text-lg">No hay estudiantes registrados.</p>
          )}
        </div>
      )}

      {activeTab === 'teachersChecklist' && (
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Avance del Checklist Diario por Profesor</h3>
          <div className="mb-6 flex items-center space-x-4">
            <label htmlFor="checklist-admin-date" className="block text-gray-700 text-sm font-bold">
              Fecha del Checklist:
            </label>
            <input
              type="date"
              id="checklist-admin-date"
              className="shadow border rounded-lg py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                         bg-white" // Keep white for admin input for contrast
              value={selectedChecklistDate}
              onChange={(e) => setSelectedChecklistDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]} // Cannot select future dates
              aria-label="Seleccionar fecha para ver el checklist del profesor"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Profesor</th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actividades Completadas</th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Total Actividades</th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Progreso (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {/* For simplicity, we are showing one mock teacher. In a real app, this would loop through all teachers. */}
                <tr className="hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-700 font-medium">{teacherChecklistSummary.teacherName}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{teacherChecklistSummary.completedActivities}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{teacherChecklistSummary.totalPossibleActivities}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-blue-600 h-2.5 rounded-full"
                        style={{ width: `${teacherChecklistSummary.completionPercentage}%` }}
                        aria-valuenow={parseFloat(teacherChecklistSummary.completionPercentage)}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        role="progressbar"
                      ></div>
                    </div>
                    <span className="ml-2 text-xs font-medium text-gray-700">{teacherChecklistSummary.completionPercentage}%</span>
                  </td>
                </tr>
              </tbody>
            </table>
            {teacherChecklistSummary.totalPossibleActivities === 0 && (
              <p className="mt-4 text-gray-600 text-center text-lg">No hay actividades de checklist definidas para el profesor en esta fecha.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;