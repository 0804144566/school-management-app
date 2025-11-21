// components/AttendanceForm.tsx
import React, { useState, useEffect } from 'react';
import { AttendanceRecord, AttendanceStatus, Student } from '../types';
import StudentSelector from './StudentSelector';

interface AttendanceFormProps {
  students: Student[];
  onAddAttendance: (attendance: Omit<AttendanceRecord, 'id'>) => void;
}

/**
 * `AttendanceForm` component for teachers to record attendance.
 * @param {AttendanceFormProps} props - The props for the AttendanceForm component.
 * @param {Student[]} props.students - An array of student objects.
 * @param {(attendance: Omit<AttendanceRecord, 'id'>) => void} props.onAddAttendance - Callback function to add a new attendance record.
 */
const AttendanceForm: React.FC<AttendanceFormProps> = ({ students, onAddAttendance }) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string | undefined>(undefined);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]); // Current date in YYYY-MM-DD
  const [status, setStatus] = useState<AttendanceStatus>(AttendanceStatus.PRESENT);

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
    if (!selectedStudentId || !date) {
      alert('Por favor, seleccione un estudiante y una fecha.');
      return;
    }

    onAddAttendance({
      studentId: selectedStudentId,
      date,
      status,
    });

    // Reset form, keep selectedStudentId
    setDate(new Date().toISOString().split('T')[0]);
    setStatus(AttendanceStatus.PRESENT);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Registrar Asistencia</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <StudentSelector
          students={students}
          selectedStudentId={selectedStudentId}
          onSelectStudent={setSelectedStudentId}
        />

        <div>
          <label htmlFor="attendance-date" className="block text-gray-700 text-sm font-bold mb-2">
            Fecha:
          </label>
          <input
            type="date"
            id="attendance-date"
            className="shadow appearance-none border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                       bg-gray-700 text-gray-200 placeholder-gray-400"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            aria-required="true"
          />
        </div>

        <div>
          <label htmlFor="attendance-status" className="block text-gray-700 text-sm font-bold mb-2">
            Estado:
          </label>
          <select
            id="attendance-status"
            className="shadow border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                       bg-gray-700 text-gray-200 placeholder-gray-400"
            value={status}
            onChange={(e) => setStatus(e.target.value as AttendanceStatus)}
            required
            aria-required="true"
          >
            {Object.values(AttendanceStatus).map((stat) => (
              <option key={stat} value={stat}>{stat}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
        >
          Añadir Asistencia
        </button>
      </form>
    </div>
  );
};

export default AttendanceForm;