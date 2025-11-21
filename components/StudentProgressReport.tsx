// components/StudentProgressReport.tsx
import React, { useMemo, useState } from 'react';
import { Student, Grade, AttendanceRecord, AttendanceStatus, Assignment } from '../types';
import StudentSelector from './StudentSelector';
import { DEFAULT_PROFILE_PICTURE_URL } from '../constants';
import { getAssignmentProgress } from '../utils/assignmentUtils'; // Import the utility function

interface StudentProgressReportProps {
  students: Student[];
  grades: Grade[];
  attendance: AttendanceRecord[];
  assignments: Assignment[]; // New prop for detailed assignments
}

/**
 * `StudentProgressReport` component for parents to view their child's progress.
 * Displays grades, attendance records, and detailed assignment progress for a selected student,
 * including their profile picture.
 * @param {StudentProgressReportProps} props - The props for the StudentProgressReport component.
 * @param {Student[]} props.students - An array of all student objects.
 * @param {Grade[]} props.grades - An array of all grade records.
 * @param {AttendanceRecord[]} props.attendance - An array of all attendance records.
 * @param {Assignment[]} props.assignments - An array of all detailed assignment records.
 */
const StudentProgressReport: React.FC<StudentProgressReportProps> = ({ students, grades, attendance, assignments }) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string | undefined>(undefined);
  const [sortConfig, setSortConfig] = useState<{ key: keyof Grade; direction: 'ascending' | 'descending' } | null>(null);
  const [activeTab, setActiveTab] = useState<'grades' | 'attendance' | 'assignments'>('grades');

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedStudentId),
    [selectedStudentId, students]
  );

  const studentGrades = useMemo(() => {
    let sortableGrades = grades.filter((grade) => grade.studentId === selectedStudentId);
    if (sortConfig !== null) {
      sortableGrades.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return sortConfig.direction === 'ascending' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
        }
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortConfig.direction === 'ascending' ? aValue - bValue : bValue - aValue;
        }
        return 0; // Should not happen with current keys
      });
    }
    
    // Calculate average grades by subject for the 'Notas' tab
    // Fix: 'forEach' should be called on 'sortableGrades' which is an array of Grade objects.
    const gradesBySubject: { [key: string]: { totalScore: number; count: number } } = {};
    sortableGrades.forEach(grade => {
      if (!gradesBySubject[grade.subject]) {
        gradesBySubject[grade.subject] = { totalScore: 0, count: 0 };
      }
      gradesBySubject[grade.subject].totalScore += grade.score;
      gradesBySubject[grade.subject].count += 1;
    });

    const averageGrades = Object.entries(gradesBySubject).map(([subject, data]) => ({
      subject,
      average: (data.totalScore / data.count).toFixed(2),
    }));

    return { sortedGrades: sortableGrades, averageGrades };
  }, [grades, selectedStudentId, sortConfig]);

  const studentAttendance = useMemo(
    () => attendance.filter((rec) => rec.studentId === selectedStudentId),
    [attendance, selectedStudentId]
  );

  // Group student assignments by subject for the 'Evaluaciones Detalladas' tab
  const groupedStudentAssignments = useMemo(() => {
    const assignmentsForStudent = assignments.filter((assign) => assign.studentId === selectedStudentId);
    const grouped: { [subject: string]: Assignment[] } = {};

    assignmentsForStudent.forEach(assignment => {
      if (!grouped[assignment.subject]) {
        grouped[assignment.subject] = [];
      }
      grouped[assignment.subject].push(assignment);
    });

    // Sort assignments within each subject by due date
    for (const subject in grouped) {
      grouped[subject].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    }

    return grouped;
  }, [assignments, selectedStudentId]);

  const requestSort = (key: keyof Grade) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getClassNamesFor = (name: keyof Grade) => {
    if (!sortConfig) {
      return '';
    }
    return sortConfig.key === name ? (sortConfig.direction === 'ascending' ? 'sort-asc' : 'sort-desc') : '';
  };

  const today = useMemo(() => new Date(new Date().toDateString()), []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Progreso del Estudiante</h2>
      <StudentSelector
        students={students}
        selectedStudentId={selectedStudentId}
        onSelectStudent={setSelectedStudentId}
        label="Seleccionar Hijo/a"
      />

      {selectedStudent ? (
        <div className="mt-6 space-y-8">
          <div className="flex flex-col items-center mb-6">
            <img
              src={selectedStudent.profilePictureUrl || DEFAULT_PROFILE_PICTURE_URL}
              alt={`Foto de perfil de ${selectedStudent.name}`}
              className="w-28 h-28 rounded-full object-cover mb-4 border-4 border-blue-500 shadow-lg"
              aria-label={`Foto de perfil de ${selectedStudent.name}`}
            />
            <h3 className="text-2xl font-bold text-gray-800">
              {selectedStudent.name} <span className="text-gray-600 font-medium text-lg">({selectedStudent.gradeLevel})</span>
            </h3>
          </div>

          <div className="mb-4 border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('grades')}
                className={`${
                  activeTab === 'grades'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm`}
                aria-current={activeTab === 'grades' ? 'page' : undefined}
              >
                Notas
              </button>
              <button
                onClick={() => setActiveTab('attendance')}
                className={`${
                  activeTab === 'attendance'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm`}
                aria-current={activeTab === 'attendance' ? 'page' : undefined}
              >
                Asistencia
              </button>
              <button
                onClick={() => setActiveTab('assignments')}
                className={`${
                  activeTab === 'assignments'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm`}
                aria-current={activeTab === 'assignments' ? 'page' : undefined}
              >
                Evaluaciones Detalladas
              </button>
            </nav>
          </div>

          {activeTab === 'grades' && (
            <div>
              <h4 className="text-xl font-semibold mb-3 text-gray-800 border-b pb-2">Notas Registradas</h4>
              {studentGrades.sortedGrades.length > 0 ? (
                <>
                  <div className="overflow-x-auto mb-6">
                    <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                      <thead className="bg-gray-100">
                        <tr>
                          <th
                            className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-200 transition duration-150 ease-in-out"
                            onClick={() => requestSort('subject')}
                            scope="col"
                          >
                            Materia {getClassNamesFor('subject') && <span className={`inline-block ml-1 ${getClassNamesFor('subject') === 'sort-asc' ? 'transform rotate-180' : ''}`}>&#9650;</span>}
                          </th>
                          <th
                            className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-200 transition duration-150 ease-in-out"
                            onClick={() => requestSort('score')}
                            scope="col"
                          >
                            Puntuación {getClassNamesFor('score') && <span className={`inline-block ml-1 ${getClassNamesFor('score') === 'sort-asc' ? 'transform rotate-180' : ''}`}>&#9650;</span>}
                          </th>
                          <th
                            className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-200 transition duration-150 ease-in-out"
                            onClick={() => requestSort('date')}
                            scope="col"
                          >
                            Fecha {getClassNamesFor('date') && <span className={`inline-block ml-1 ${getClassNamesFor('date') === 'sort-asc' ? 'transform rotate-180' : ''}`}>&#9650;</span>}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {studentGrades.sortedGrades.map((grade) => (
                          <tr key={grade.id} className="hover:bg-gray-50">
                            <td className="py-3 px-4 text-sm text-gray-700">{grade.subject}</td>
                            <td className="py-3 px-4 text-sm text-gray-700">{grade.score}</td>
                            <td className="py-3 px-4 text-sm text-gray-700">{grade.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Average Grades by Subject */}
                  <h4 className="text-xl font-semibold mb-3 text-gray-800 border-b pb-2 mt-8">Promedio de Notas por Materia</h4>
                  <div className="overflow-x-auto">
                    <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider" scope="col">Materia</th>
                          <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider" scope="col">Promedio</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {studentGrades.averageGrades.map((avg) => (
                          <tr key={avg.subject} className="hover:bg-gray-50">
                            <td className="py-3 px-4 text-sm text-gray-700">{avg.subject}</td>
                            <td className="py-3 px-4 text-sm text-gray-700">{avg.average}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <p className="text-gray-600 italic">No hay notas registradas para este estudiante.</p>
              )}
            </div>
          )}

          {activeTab === 'attendance' && (
            <div>
              <h4 className="text-xl font-semibold mb-3 text-gray-800 border-b pb-2">Registros de Asistencia</h4>
              {studentAttendance.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider" scope="col">Fecha</th>
                        <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider" scope="col">Estado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {studentAttendance.map((record) => (
                        <tr key={record.id} className="hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm text-gray-700">{record.date}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">
                            <span
                              className={`px-2 py-1 text-xs font-semibold rounded-full
                              ${record.status === AttendanceStatus.PRESENT ? 'bg-green-100 text-green-800' : ''}
                              ${record.status === AttendanceStatus.ABSENT ? 'bg-red-100 text-red-800' : ''}
                              ${record.status === AttendanceStatus.LATE ? 'bg-yellow-100 text-yellow-800' : ''}
                              `}
                            >
                              {record.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-600 italic">No hay registros de asistencia para este estudiante.</p>
              )}
            </div>
          )}

          {activeTab === 'assignments' && (
            <div>
              <h4 className="text-xl font-semibold mb-3 text-gray-800 border-b pb-2">Progreso de Evaluaciones Detalladas</h4>
              {Object.keys(groupedStudentAssignments).length > 0 ? (
                Object.entries(groupedStudentAssignments).map(([subject, assignmentsInSubject]) => (
                  <div key={subject} className="mb-8">
                    <h4 className="text-lg font-bold text-gray-800 mb-3 mt-4 px-2 py-1 bg-gray-100 rounded-md border-l-4 border-blue-500">Materia: {subject}</h4>
                    <div className="overflow-x-auto">
                      <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                        <thead className="bg-gray-100">
                          <tr>
                            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Tipo</th>
                            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Descripción</th>
                            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Fecha de Entrega</th>
                            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Estado de Entrega</th>
                            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Puntuación (0-10)</th>
                            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Estado de Calificación</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {assignmentsInSubject.map((assignment) => {
                            const dueDate = new Date(assignment.dueDate);
                            const isOverdue = dueDate < today && !assignment.isSubmitted;
                            const submissionStatusText = assignment.isSubmitted
                              ? `Entregada ${assignment.submittedDate ? `(${assignment.submittedDate})` : ''}`
                              : (isOverdue ? 'Vencida y No Entregada' : 'No Entregada');
                            const submissionStatusClass = assignment.isSubmitted ? 'text-green-600' : (isOverdue ? 'text-red-600 font-semibold' : 'text-gray-700');
                            
                            const gradingStatusText = assignment.isGraded ? 'Calificada' : 'Pendiente';
                            const gradingStatusClass = assignment.isGraded ? 'text-green-600' : 'text-orange-500';

                            return (
                              <tr key={assignment.id} className="hover:bg-gray-50">
                                <td className="py-3 px-4 text-sm text-gray-700">{assignment.type}</td>
                                <td className="py-3 px-4 text-sm text-gray-700">{assignment.description}</td>
                                <td className="py-3 px-4 text-sm text-gray-700">{assignment.dueDate}</td>
                                <td className="py-3 px-4 text-sm">
                                  <span className={submissionStatusClass}>{submissionStatusText}</span>
                                </td>
                                <td className="py-3 px-4 text-sm text-gray-700">
                                  {assignment.score !== null ? assignment.score : 'N/A'}
                                </td>
                                <td className="py-3 px-4 text-sm">
                                  <span className={gradingStatusClass}>{gradingStatusText}</span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-600 italic">No hay evaluaciones detalladas registradas para este estudiante.</p>
              )}
            </div>
          )}

        </div>
      ) : (
        <p className="mt-4 text-gray-600 text-center text-lg">Por favor, seleccione un estudiante para ver su progreso.</p>
      )}
    </div>
  );
};

export default StudentProgressReport;