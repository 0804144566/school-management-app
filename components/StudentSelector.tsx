// components/StudentSelector.tsx
import React from 'react';
import { Student } from '../types';

interface StudentSelectorProps {
  students: Student[];
  selectedStudentId: string | undefined;
  onSelectStudent: (studentId: string) => void;
  label?: string;
  disabled?: boolean;
}

/**
 * `StudentSelector` component for choosing a student from a dropdown list.
 * @param {StudentSelectorProps} props - The props for the StudentSelector component.
 * @param {Student[]} props.students - An array of student objects to display in the selector.
 * @param {string | undefined} props.selectedStudentId - The ID of the currently selected student.
 * @param {(studentId: string) => void} props.onSelectStudent - Callback function when a student is selected.
 * @param {string} [props.label='Seleccionar Estudiante'] - Optional label for the selector.
 * @param {boolean} [props.disabled=false] - Optional flag to disable the selector.
 */
const StudentSelector: React.FC<StudentSelectorProps> = ({
  students,
  selectedStudentId,
  onSelectStudent,
  label = 'Seleccionar Estudiante',
  disabled = false,
}) => {
  return (
    <div className="mb-4">
      <label htmlFor="student-select" className="block text-gray-700 text-sm font-bold mb-2">
        {label}:
      </label>
      <select
        id="student-select"
        className="shadow border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-white disabled:bg-gray-200"
        value={selectedStudentId || ''}
        onChange={(e) => onSelectStudent(e.target.value)}
        disabled={disabled}
        aria-label={label}
      >
        <option value="" disabled>-- {label} --</option>
        {students.map((student) => (
          <option key={student.id} value={student.id}>
            {student.name} ({student.gradeLevel})
          </option>
        ))}
      </select>
    </div>
  );
};

export default StudentSelector;