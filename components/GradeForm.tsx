// components/GradeForm.tsx
import React, { useState, useEffect } from 'react';
import { Grade, Student } from '../types';
import StudentSelector from './StudentSelector';

interface GradeFormProps {
  students: Student[];
  onAddGrade: (grade: Omit<Grade, 'id'>) => void;
}

/**
 * `GradeForm` component for teachers to add new grade records.
 * @param {GradeFormProps} props - The props for the GradeForm component.
 * @param {Student[]} props.students - An array of student objects.
 * @param {(grade: Omit<Grade, 'id'>) => void} props.onAddGrade - Callback function to add a new grade.
 */
const GradeForm: React.FC<GradeFormProps> = ({ students, onAddGrade }) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string | undefined>(undefined);
  const [subject, setSubject] = useState<string>('');
  const [score, setScore] = useState<number | ''>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]); // Current date in YYYY-MM-DD

  useEffect(() => {
    // If students array changes and selectedStudentId is no longer valid, reset it
    if (selectedStudentId && !students.some(s => s.id === selectedStudentId)) {
      setSelectedStudentId(undefined);
    } else if (!selectedStudentId && students.length > 0) {
      // Optionally pre-select the first student if none is selected
      // setSelectedStudentId(students[0].id);
    }
  }, [students, selectedStudentId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || !subject || score === '' || score < 0 || score > 10) { // Changed max score to 10
      alert('Por favor, complete todos los campos correctamente y la puntuación debe ser entre 0 y 10.');
      return;
    }

    onAddGrade({
      studentId: selectedStudentId,
      subject,
      score: score as number,
      date,
    });

    // Reset form
    setSubject('');
    setScore('');
    setDate(new Date().toISOString().split('T')[0]);
    // Keep selectedStudentId for quick successive entries for the same student
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Registrar Nueva Nota</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <StudentSelector
          students={students}
          selectedStudentId={selectedStudentId}
          onSelectStudent={setSelectedStudentId}
        />

        <div>
          <label htmlFor="subject" className="block text-gray-700 text-sm font-bold mb-2">
            Materia:
          </label>
          <input
            type="text"
            id="subject"
            className="shadow appearance-none border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                       bg-gray-700 text-gray-200 placeholder-gray-400"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Ej: Matemáticas"
            required
            aria-required="true"
          />
        </div>

        <div>
          <label htmlFor="score" className="block text-gray-700 text-sm font-bold mb-2">
            Puntuación (0-10):
          </label>
          <input
            type="number"
            id="score"
            className="shadow appearance-none border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                       bg-gray-700 text-gray-200 placeholder-gray-400"
            value={score}
            onChange={(e) => setScore(parseFloat(e.target.value))}
            min="0"
            max="10" // Changed max score to 10
            placeholder="Ej: 8" // Updated placeholder
            required
            aria-required="true"
          />
        </div>

        <div>
          <label htmlFor="date" className="block text-gray-700 text-sm font-bold mb-2">
            Fecha:
          </label>
          <input
            type="date"
            id="date"
            className="shadow appearance-none border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                       bg-gray-700 text-gray-200 placeholder-gray-400"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            aria-required="true"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
        >
          Añadir Nota
        </button>
      </form>
    </div>
  );
};

export default GradeForm;