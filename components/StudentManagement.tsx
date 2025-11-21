// components/StudentManagement.tsx
import React, { useState, useEffect } from 'react';
import { Student, Assignment } from '../types';
import { DEFAULT_PROFILE_PICTURE_URL } from '../constants';
import { blobToBase64 } from '../src/utils/imageUtils';
import { getAssignmentProgress } from '../src/utils/assignmentUtils'; // Import the utility function
import { useAppStore } from '../src/store'; // Import useAppStore

interface StudentManagementProps {
  students: Student[];
  onUpdateStudentProfilePicture: (studentId: string, profilePictureUrl: string | undefined) => void;
  assignments: Assignment[]; // New prop: detailed assignments
}

/**
 * `StudentManagement` component for teachers to manage student profile pictures and view assignment progress.
 * Allows uploading new pictures or removing existing ones, and displays a summary of detailed assignment progress.
 * @param {StudentManagementProps} props - The props for the StudentManagement component.
 * @param {Student[]} props.students - An array of all student objects.
 * @param {(studentId: string, profilePictureUrl: string | undefined) => void} props.onUpdateStudentProfilePicture - Callback to update a student's profile picture.
 * @param {Assignment[]} props.assignments - An array of all detailed assignment records.
 */
const StudentManagement: React.FC<StudentManagementProps> = ({ students, onUpdateStudentProfilePicture, assignments }) => {
  console.log('StudentManagement: Received students:', students);
  console.log('StudentManagement: Received assignments:', assignments);
  const handleAddStudent = useAppStore((state) => state.handleAddStudent); // Get handleAddStudent from store
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(undefined);
  const [studentToEdit, setStudentToEdit] = useState<Student | null>(null);

  // State for new student form
  const [newStudentName, setNewStudentName] = useState<string>('');
  const [newStudentGradeLevel, setNewStudentGradeLevel] = useState<string>('');

  useEffect(() => {
    // If the student being edited is removed from the global students list, close the modal
    if (studentToEdit && !students.some(s => s.id === studentToEdit.id)) {
      resetForm();
    }
  }, [students, studentToEdit]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setSelectedFile(null);
      setPreviewUrl(undefined);
    }
  };

  const handleSavePicture = async () => {
    if (studentToEdit && selectedFile) {
      try {
        const base64Image = await blobToBase64(selectedFile);
        await onUpdateStudentProfilePicture(studentToEdit.id, base64Image); // Await the API call
        resetForm();
      } catch (error) {
        console.error("Error al convertir o guardar la imagen:", error);
        alert("Hubo un error al guardar la imagen.");
      }
    }
  };

  const handleRemovePicture = async () => {
    if (studentToEdit) {
      try {
        await onUpdateStudentProfilePicture(studentToEdit.id, undefined); // Set to undefined to remove
        resetForm();
      } catch (error) {
        console.error("Error al eliminar la imagen:", error);
        alert("Hubo un error al eliminar la imagen.");
      }
    }
  };

  const startEditing = (student: Student) => {
    setStudentToEdit(student);
    setPreviewUrl(student.profilePictureUrl); // Show current picture as preview
    setSelectedFile(null);
  };

  const resetForm = () => {
    setStudentToEdit(null);
    setSelectedFile(null);
    setPreviewUrl(undefined);
  };

  const handleNewStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName || !newStudentGradeLevel) {
      alert('Por favor, ingrese el nombre y el nivel de grado del nuevo estudiante.');
      return;
    }
    await handleAddStudent({ name: newStudentName, gradeLevel: newStudentGradeLevel });
    setNewStudentName('');
    setNewStudentGradeLevel('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-6 text-gray-800">Gestionar Estudiantes y Fotos de Perfil</h2>

      {/* Add New Student Form */}
      <div className="mb-8 p-4 border rounded-lg bg-gray-50">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Añadir Nuevo Estudiante</h3>
        <form onSubmit={handleNewStudentSubmit} className="space-y-4">
          <div>
            <label htmlFor="new-student-name" className="block text-gray-700 text-sm font-bold mb-2">
              Nombre del Estudiante:
            </label>
            <input
              type="text"
              id="new-student-name"
              className="shadow appearance-none border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={newStudentName}
              onChange={(e) => setNewStudentName(e.target.value)}
              placeholder="Nombre completo"
              required
            />
          </div>
          <div>
            <label htmlFor="new-student-grade" className="block text-gray-700 text-sm font-bold mb-2">
              Nivel de Grado:
            </label>
            <input
              type="text"
              id="new-student-grade"
              className="shadow appearance-none border rounded-lg w-full py-2 px-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={newStudentGradeLevel}
              onChange={(e) => setNewStudentGradeLevel(e.target.value)}
              placeholder="Ej: 5to Grado, Preescolar"
              required
            />
          </div>
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            Añadir Estudiante
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map((student) => {
          const progress = getAssignmentProgress(student.id, assignments); // Use the utility function
          return (
            <div key={student.id} className="border border-gray-200 rounded-lg p-4 flex flex-col items-center shadow-sm hover:shadow-md transition-shadow duration-200">
              <img
                src={student.profilePictureUrl || DEFAULT_PROFILE_PICTURE_URL}
                alt={`Foto de perfil de ${student.name}`}
                className="w-24 h-24 rounded-full object-cover mb-3 border-2 border-blue-400"
                aria-label={`Foto de perfil de ${student.name}`}
              />
              <h3 className="text-lg font-bold text-gray-800 text-center">{student.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{student.gradeLevel}</p>

              {/* Assignment Progress Summary */}
              <div className="text-sm text-gray-700 w-full mb-4 px-2">
                <p className="font-semibold mb-2">Progreso de Evaluaciones:</p>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  <li>Tareas: {progress.homework.submitted}/{progress.homework.total} entregadas, {progress.homework.graded} calificadas ({progress.homework.overdueNotSubmitted} vencidas)</li>
                  <li>Trabajos Grupales: {progress.groupWork.graded}/{progress.groupWork.total} calificados</li>
                  <li>Exposiciones: {progress.exposition.graded}/{progress.exposition.total} calificadas</li>
                  <li>Rev. Cuaderno: {progress.notebookReview.graded}/{progress.notebookReview.total} calificadas</li>
                  <li>Rev. Libro: {progress.bookReview.graded}/{progress.bookReview.total} calificadas</li>
                  <li>Rev. Firmas: {progress.signatureReview.graded}/{progress.signatureReview.total} calificadas</li>
                </ul>
              </div>

              <button
                onClick={() => startEditing(student)}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg text-sm transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-400"
                aria-controls={`edit-dialog-${student.id}`}
              >
                Cambiar Foto
              </button>
            </div>
          );
        })}
      </div>

      {studentToEdit && (
        <div
          className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-picture-title"
          id={`edit-dialog-${studentToEdit.id}`}
        >
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-lg w-full">
            <h3 id="edit-profile-picture-title" className="text-xl font-bold text-gray-800 mb-4 text-center">
              Gestionar Foto de Perfil de {studentToEdit.name}
            </h3>

            <div className="flex flex-col items-center mb-6">
              <img
                src={previewUrl || studentToEdit.profilePictureUrl || DEFAULT_PROFILE_PICTURE_URL}
                alt={`Vista previa de ${studentToEdit.name}`}
                className="w-32 h-32 rounded-full object-cover mb-4 border-2 border-blue-500"
              />
              <input
                type="file"
                accept="image/png, image/jpeg, image/gif"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-700
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-blue-50 file:text-blue-700
                hover:file:bg-blue-100 mb-4"
                aria-label="Seleccionar nueva foto de perfil"
              />
            </div>

            <div className="flex justify-center space-x-4">
              {selectedFile && (
                <button
                  onClick={handleSavePicture}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-400"
                >
                  Guardar Foto
                </button>
              )}
              {studentToEdit.profilePictureUrl && !selectedFile && ( // Only show remove if there's a current pic and no new file selected
                <button
                  onClick={handleRemovePicture}
                  className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  Remover Foto
                </button>
              )}
              <button
                onClick={resetForm}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentManagement;