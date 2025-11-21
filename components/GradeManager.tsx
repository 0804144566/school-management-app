// components/GradeManager.tsx
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Student, Assignment, AssessmentType } from '../types';
import StudentSelector from './StudentSelector';
import { DEFAULT_PROFILE_PICTURE_URL } from '../constants';

interface GradeManagerProps {
  students: Student[];
  assignments: Assignment[];
  onAddOrUpdateAssignment: (assignment: Assignment) => void; // Now handles API calls
}

// Frontend will use temporary IDs like 'ASG-TEMP-...' for new assignments before saving
// The backend will generate real MongoDB _id upon creation.
// Frontend ID generation is only for local UI management.
const generateUniqueTempAssignmentId = (): string => `ASG-TEMP-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

/**
 * `GradeManager` component for teachers to manage detailed assignments and assessments.
 * Allows adding new assignments, and updating scores and submission status for existing ones.
 * Features include student selection, filtering by assessment type, and due date checks.
 * @param {GradeManagerProps} props - The props for the GradeManager component.
 * @param {Student[]} props.students - An array of all student objects.
 * @param {Assignment[]} props.assignments - An array of all detailed assignment records.
 * @param {(assignment: Assignment) => void} props.onAddOrUpdateAssignment - Callback to add or update an assignment (now makes API calls).
 */
const GradeManager: React.FC<GradeManagerProps> = ({ students, assignments, onAddOrUpdateAssignment }) => {
  console.log('GradeManager: Received students:', students);
  console.log('GradeManager: Received assignments:', assignments);
  const [selectedStudentId, setSelectedStudentId] = useState<string | undefined>(undefined);
  const [selectedAssessmentType, setSelectedAssessmentType] = useState<AssessmentType | ''>('');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>(''); // New state for subject filter
  const [newAssignmentSubject, setNewAssignmentSubject] = useState<string>(''); // New state for subject
  const [newAssignmentDescription, setNewAssignmentDescription] = useState<string>('');
  const [newAssignmentDueDate, setNewAssignmentDueDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // State for inline score editing
  const [editingScoreId, setEditingScoreId] = useState<string | null>(null);
  const [currentEditScore, setCurrentEditScore] = useState<number | '' | null>(null);

  useEffect(() => {
    // If students array changes and selectedStudentId is no longer valid, reset it
    if (selectedStudentId && !students.some(s => s.id === selectedStudentId)) {
      setSelectedStudentId(undefined);
    }
  }, [students, selectedStudentId]);

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedStudentId),
    [selectedStudentId, students]
  );

  const uniqueSubjects = useMemo(() => { // 
    const subjects = new Set<string>();
    assignments.forEach(assignment => {
      if (assignment.studentId === selectedStudentId) { // Only show subjects relevant to selected student
        subjects.add(assignment.subject);
      }
    });
    return Array.from(subjects).sort();
  }, [assignments, selectedStudentId]);

  const filteredAssignments = useMemo(() => {
    return assignments.filter(
      (assign) =>
        assign.studentId === selectedStudentId &&
        (selectedAssessmentType === '' || assign.type === selectedAssessmentType) &&
        (selectedSubjectFilter === '' || assign.subject === selectedSubjectFilter) // Apply subject filter
    ).sort((a, b) => a.dueDate.localeCompare(b.dueDate)); // Sort by due date
  }, [assignments, selectedStudentId, selectedAssessmentType, selectedSubjectFilter]);

  const handleAddNewAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validate newAssignmentSubject along with other fields
    if (!selectedStudentId || !selectedAssessmentType || !newAssignmentSubject || !newAssignmentDescription || !newAssignmentDueDate) {
      alert('Por favor, complete todos los campos para añadir una nueva evaluación.');
      return;
    }

    const newAssignment: Omit<Assignment, 'id'> = { // Use Omit as backend generates ID
      studentId: selectedStudentId,
      subject: newAssignmentSubject, // Include the new subject
      type: selectedAssessmentType,
      description: newAssignmentDescription,
      score: null,
      dueDate: newAssignmentDueDate,
      submittedDate: null,
      isSubmitted: false,
      isGraded: false,
    };

    await onAddOrUpdateAssignment({ id: generateUniqueTempAssignmentId(), ...newAssignment }); // Pass a temp ID for UI management
    setNewAssignmentSubject(''); // Reset subject field
    setNewAssignmentDescription('');
    setNewAssignmentDueDate(new Date().toISOString().split('T')[0]);
  };

  const handleUpdateAssignment = useCallback(async (updatedAssignment: Assignment) => {
    if (updatedAssignment.score !== null && (updatedAssignment.score < 0 || updatedAssignment.score > 10)) {
        alert('La puntuación debe ser entre 0 y 10.');
        return;
    }
    // Automatically set isGraded and isSubmitted based on inputs
    const assignmentToSave: Assignment = {
        ...updatedAssignment,
        isGraded: updatedAssignment.score !== null,
        isSubmitted: updatedAssignment.submittedDate !== null // isSubmitted is true if a submittedDate is present
    };
    await onAddOrUpdateAssignment(assignmentToSave);
  }, [onAddOrUpdateAssignment]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-6 text-gray-800">Gestionar Evaluaciones Detalladas</h2>

      <StudentSelector
        students={students}
        selectedStudentId={selectedStudentId}
        onSelectStudent={setSelectedStudentId}
        label="Seleccionar Estudiante"
        disabled={false}
      />

      {selectedStudent ? (
        <div className="flex flex-col items-center mb-6">
          <img
            src={selectedStudent.profilePictureUrl || DEFAULT_PROFILE_PICTURE_URL}
            alt={`Foto de perfil de ${selectedStudent.name}`}
            className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-blue-500 shadow-lg"
            aria-label={`Foto de perfil de ${selectedStudent.name}`}
          />
          <h3 className="text-2xl font-bold text-gray-800">
            {selectedStudent.name} <span className="text-gray-600 font-medium text-lg">({selectedStudent.gradeLevel})</span>
          </h3>
        </div>
      ) : (
        <p className="mt-4 text-gray-600 text-center text-lg">Por favor, seleccione un estudiante para gestionar sus evaluaciones.</p>
      )}

      {selectedStudentId && (
        <div className="space-y-8 mt-6">
          {/* Add New Assignment Section */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Añadir Nueva Evaluación</h3>
            <form onSubmit={handleAddNewAssignment} className="space-y-4">
              <div>
                <label htmlFor="assessment-type" className="block text-gray-700 text-sm font-bold mb-2">
                  Tipo de Evaluación:
                </label>
                <select
                  id="assessment-type"
                  className="shadow border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                             bg-gray-700 text-gray-200 placeholder-gray-400"
                  value={selectedAssessmentType}
                  onChange={(e) => setSelectedAssessmentType(e.target.value as AssessmentType)}
                  required
                  aria-required="true"
                >
                  <option value="" disabled>-- Seleccione un tipo --</option>
                  {Object.values(AssessmentType).map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              {/* New Subject input field */}
              <div>
                <label htmlFor="new-subject" className="block text-gray-700 text-sm font-bold mb-2">
                  Materia:
                </label>
                <input
                  type="text"
                  id="new-subject"
                  className="shadow appearance-none border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                             bg-gray-700 text-gray-200 placeholder-gray-400"
                  value={newAssignmentSubject}
                  onChange={(e) => setNewAssignmentSubject(e.target.value)}
                  placeholder="Ej: Matemáticas, Lengua"
                  required
                  aria-required="true"
                />
              </div>
              <div>
                <label htmlFor="new-description" className="block text-gray-700 text-sm font-bold mb-2">
                  Descripción:
                </label>
                <input
                  type="text"
                  id="new-description"
                  className="shadow appearance-none border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                             bg-gray-700 text-gray-200 placeholder-gray-400"
                  value={newAssignmentDescription}
                  onChange={(e) => setNewAssignmentDescription(e.target.value)}
                  placeholder="Ej: Tarea #1 Ecuaciones, Proyecto Beta"
                  required
                  aria-required="true"
                />
              </div>
              <div>
                <label htmlFor="new-due-date" className="block text-gray-700 text-sm font-bold mb-2">
                  Fecha de Entrega:
                </label>
                <input
                  type="date"
                  id="new-due-date"
                  className="shadow appearance-none border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                             bg-gray-700 text-gray-200 placeholder-gray-400"
                  value={newAssignmentDueDate}
                  onChange={(e) => setNewAssignmentDueDate(e.target.value)}
                  required
                  aria-required="true"
                />
              </div>
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                Añadir Evaluación
              </button>
            </form>
          </div>

          {/* List Existing Assignments Section */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Evaluaciones Existentes</h3>
            <div className="flex flex-wrap gap-4 mb-4">
              {/* Filter by Assessment Type */}
              <div className="flex-1 min-w-[200px]">
                <label htmlFor="filter-assessment-type" className="block text-gray-700 text-sm font-bold mb-2">
                  Filtrar por Tipo:
                </label>
                <select
                  id="filter-assessment-type"
                  className="shadow border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                             bg-gray-700 text-gray-200 placeholder-gray-400"
                  value={selectedAssessmentType}
                  onChange={(e) => setSelectedAssessmentType(e.target.value as AssessmentType | '')}
                  aria-label="Filtrar evaluaciones por tipo"
                >
                  <option value="">-- Todos los Tipos --</option>
                  {Object.values(AssessmentType).map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* New Filter by Subject */}
              <div className="flex-1 min-w-[200px]">
                <label htmlFor="filter-subject" className="block text-gray-700 text-sm font-bold mb-2">
                  Filtrar por Materia:
                </label>
                <select
                  id="filter-subject"
                  className="shadow border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                             bg-gray-700 text-gray-200 placeholder-gray-400"
                  value={selectedSubjectFilter}
                  onChange={(e) => setSelectedSubjectFilter(e.target.value)}
                  aria-label="Filtrar evaluaciones por materia"
                >
                  <option value="">-- Todas las Materias --</option>
                  {uniqueSubjects.map((subject) => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>
            </div>

            {filteredAssignments.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Tipo</th><th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Materia</th><th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Descripción</th><th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Fecha de Entrega</th><th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Entregada</th><th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider min-w-[150px]">Puntuación (0-10)</th><th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider min-w-[100px]">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredAssignments.map((assignment) => {
                      const isPastDue = new Date(assignment.dueDate) < new Date(new Date().toDateString());
                      const canModifySubmission = true; // Teacher can always modify submission status or date
                      // The 'canModifyScore' is now handled by the inline edit state.

                      return (
                        <tr key={assignment.id} className="hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm text-gray-700">{assignment.type}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{assignment.subject}</td> {/* Display subject data */}
                          <td className="py-3 px-4 text-sm text-gray-700">{assignment.description}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{assignment.dueDate}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">
                            <input
                              type="checkbox"
                              checked={assignment.isSubmitted}
                              onChange={(e) => handleUpdateAssignment({ ...assignment, isSubmitted: e.target.checked, submittedDate: e.target.checked ? new Date().toISOString().split('T')[0] : null })}
                              className="form-checkbox h-4 w-4 text-blue-600 rounded"
                              disabled={!canModifySubmission}
                              aria-label={`Marcar como entregada para ${assignment.description}`}
                            />
                            {isPastDue && !assignment.isSubmitted && <span className="ml-2 text-red-500 text-xs">Vencida</span>}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-700">
                            {editingScoreId === assignment.id ? (
                              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2"> {/* Increased gap for better spacing */}
                                <input
                                  type="number"
                                  value={currentEditScore !== null ? currentEditScore : ''}
                                  onChange={(e) => setCurrentEditScore(e.target.value === '' ? null : parseFloat(e.target.value))}
                                  min="0"
                                  max="10"
                                  className="w-16 shadow appearance-none border rounded py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:ring-blue-400 bg-white" /* Fixed width for input, added bg-white */
                                  aria-label={`Puntuación para ${assignment.description}`}
                                />
                                <div className="flex gap-1 mt-1 sm:mt-0"> {/* Group buttons below input on small screens */}
                                  <button
                                    onClick={() => {
                                      if (currentEditScore === null || isNaN(currentEditScore as number) || (currentEditScore as number) < 0 || (currentEditScore as number) > 10) {
                                        alert('La puntuación debe ser un número entre 0 y 10.');
                                        return;
                                      }
                                      handleUpdateAssignment({ ...assignment, score: currentEditScore as number, isGraded: currentEditScore !== null });
                                      setEditingScoreId(null);
                                      setCurrentEditScore(null);
                                    }}
                                    className="bg-green-600 hover:bg-green-700 text-white py-1 px-2 rounded-lg text-xs transition duration-200 flex-shrink-0"
                                    aria-label={`Guardar puntuación para ${assignment.description}`}
                                  >
                                    Guardar
                                  </button>
                                  <button
                                    onClick={() => {
                                      setEditingScoreId(null);
                                      setCurrentEditScore(null); // Discard changes
                                    }}
                                    className="bg-gray-400 hover:bg-gray-500 text-white py-1 px-2 rounded-lg text-xs transition duration-200 flex-shrink-0"
                                    aria-label="Cancelar edición de puntuación"
                                  >
                                    Cancelar
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center justify-between sm:justify-start space-x-2">
                                <span className="flex-shrink-0">{assignment.score !== null ? assignment.score : 'N/A'}</span>
                                <button
                                  onClick={() => {
                                    setEditingScoreId(assignment.id);
                                    setCurrentEditScore(assignment.score); // Initialize temp score with current score
                                  }}
                                  className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-2 rounded-lg text-xs transition duration-200 flex-shrink-0"
                                  aria-label={`Editar puntuación para ${assignment.description}`}
                                >
                                  Editar
                                </button>
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-700">
                            <button
                              onClick={() => {/* Implement other action logic if needed, e.g., view details */ alert('Implementar otras acciones para ' + assignment.description)}}
                              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-1 px-3 rounded-lg text-xs transition duration-200"
                              aria-label={`Ver detalles para ${assignment.description}`}
                            >
                              Detalles
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-600 italic">No hay evaluaciones de este tipo registradas para este estudiante.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default GradeManager;