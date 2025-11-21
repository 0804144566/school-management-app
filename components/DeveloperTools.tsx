// components/DeveloperTools.tsx
import React, { useState, useRef } from 'react';
import { School, Student, Grade, AttendanceRecord, TeacherActivity, Assignment } from '../types';
import { resetDatabase, seedDatabase } from '../utils/api'; // Import API functions

// Fix: Declare global types for html2canvas and jspdf to resolve TypeScript errors.
// These declarations inform TypeScript about the presence of these libraries on the global window object,
// which are assumed to be loaded via CDN as per project guidelines.
declare global {
  interface Window {
    html2canvas: (element: HTMLElement, options?: any) => Promise<HTMLCanvasElement>;
    jspdf: {
      jsPDF: new (orientation?: string, unit?: string, format?: string) => {
        addImage(imageData: string, format: string, x: number, y: number, width: number, height: number): void;
        addPage(): void;
        save(filename: string): void;
      };
    };
  }
}

/**
 * Defines the props for the DeveloperTools component.
 */
interface DeveloperToolsProps {
  schools: School[];
  students: Student[];
  grades: Grade[];
  attendance: AttendanceRecord[];
  teacherActivities: TeacherActivity[];
  assignments: Assignment[];
  systemLogs: string[];
  onResetData: () => void; // This will now trigger the API call in App.tsx
}

/**
 * Converts an array of objects to a CSV string.
 * @param {any[]} data - The array of objects to convert.
 * @param {string} filename - The desired filename for the CSV.
 */
const exportToCsv = (data: any[], filename: string) => {
  if (data.length === 0) {
    alert('No hay datos para exportar.');
    return;
  }

  const headers = Object.keys(data[0]);
  const csvRows = [];
  csvRows.push(headers.join(',')); // Add header row

  for (const row of data) {
    const values = headers.map(header => {
      const value = row[header];
      // Handle objects/arrays within cells for CSV
      const escaped = (typeof value === 'object' && value !== null)
        ? JSON.stringify(value).replace(/"/g, '""')
        : ('' + value).replace(/"/g, '""');
      return `"${escaped}"`; // Wrap in double quotes
    });
    csvRows.push(values.join(','));
  }

  const csvString = csvRows.join('\n');
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) { // Feature detection for download attribute
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

/**
 * Exports an HTML element's content to a PDF file.
 * Requires html2canvas and jspdf to be loaded (e.g., via CDN in index.html).
 * @param {string} elementId - The ID of the HTML element to export.
 * @param {string} filename - The desired filename for the PDF.
 */
const exportToPdf = async (elementId: string, filename: string) => {
  const input = document.getElementById(elementId);
  if (!input) {
    alert('Elemento no encontrado para exportar a PDF.');
    return;
  }

  // Ensure jspdf is available from the global window object
  const { jsPDF } = window.jspdf;

  try {
    const canvas = await window.html2canvas(input, {
      scale: 2, // Increase scale for better quality
      useCORS: true, // If images are involved, ensure CORS is handled
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4'); // 'p' for portrait, 'mm' for millimeters, 'a4' size
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = canvas.height * imgWidth / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(filename);
  } catch (error) {
    console.error('Error al generar el PDF:', error);
    alert('Hubo un error al generar el PDF. Por favor, intente de nuevo.');
  }
};


/**
 * `DeveloperTools` component for the Developer role.
 * Provides tools for inspecting mock data, resetting data, and viewing simulated logs.
 * Features a tabbed interface for organization.
 * @param {DeveloperToolsProps} props - The props for the DeveloperTools component.
 * @param {School[]} props.schools - Array of mock school data.
 * @param {Student[]} props.students - Current student data.
 * @param {Grade[]} props.grades - Current grade data.
 * @param {AttendanceRecord[]} props.attendance - Current attendance data.
 * @param {TeacherActivity[]} props.teacherActivities - Current teacher activities data.
 * @param {Assignment[]} props.assignments - Current assignment data.
 * @param {string[]} props.systemLogs - Simulated system log entries.
 * @param {() => void} props.onResetData - Callback function to reset all mock data (now triggers API calls).
 */
const DeveloperTools: React.FC<DeveloperToolsProps> = ({
  schools,
  students,
  grades,
  attendance,
  teacherActivities,
  assignments,
  systemLogs,
  onResetData,
}) => {
  const [activeTab, setActiveTab] = useState<'schools' | 'dataManagement' | 'systemLogs'>('schools');

  // Enhanced DataViewer component
  const DataViewer: React.FC<{ title: string; data: any[]; fileName: string }> = ({ title, data, fileName }) => {
    const contentRef = useRef<HTMLDivElement>(null);
    const contentId = `content-${fileName.replace(/\./g, '-')}`;

    const isTabularData = Array.isArray(data) && data.length > 0 && typeof data[0] === 'object' && !Array.isArray(data[0]);
    const headers = isTabularData ? Object.keys(data[0]) : [];

    return (
      <div className="bg-gray-700 p-4 rounded-lg shadow-inner mb-4">
        <h4 className="text-lg font-semibold text-blue-200 mb-2">{title}</h4>
        <div ref={contentRef} id={contentId} className="bg-gray-800 text-green-300 p-3 rounded-md text-xs overflow-x-auto max-h-60">
          {isTabularData ? (
            <table className="min-w-full table-auto text-green-300">
              <thead>
                <tr>
                  {headers.map(header => (
                    <th key={header} className="px-2 py-1 text-left text-xs font-semibold text-blue-300 uppercase border-b border-gray-600">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-gray-700 last:border-b-0">
                    {headers.map(header => (
                      <td key={`${rowIndex}-${header}`} className="px-2 py-1 align-top">
                        {typeof row[header] === 'object' && row[header] !== null
                          ? JSON.stringify(row[header])
                          : String(row[header])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <pre className="whitespace-pre-wrap">{JSON.stringify(data, null, 2)}</pre>
          )}
        </div>
        <div className="flex space-x-2 mt-4">
          <button
            onClick={() => exportToCsv(data, fileName)}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
            aria-label={`Exportar ${title} a CSV`}
          >
            Exportar CSV
          </button>
          <button
            onClick={() => exportToPdf(contentId, fileName.replace('.csv', '.pdf'))} // Use contentId and change extension
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75"
            aria-label={`Exportar ${title} a PDF`}
          >
            Exportar PDF
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Herramientas de Desarrollador</h2>

      <div className="mb-4 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('schools')}
            className={`${
              activeTab === 'schools'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
            } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm`}
            aria-current={activeTab === 'schools' ? 'page' : undefined}
          >
            Escuelas Activas
          </button>
          <button
            onClick={() => setActiveTab('dataManagement')}
            className={`${
              activeTab === 'dataManagement'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
            } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm`}
            aria-current={activeTab === 'dataManagement' ? 'page' : undefined}
          >
            Gestión de Datos
          </button>
          <button
            onClick={() => setActiveTab('systemLogs')}
            className={`${
              activeTab === 'systemLogs'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
            } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm`}
            aria-current={activeTab === 'systemLogs' ? 'page' : undefined}
          >
            Logs del Sistema
          </button>
        </nav>
      </div>

      {activeTab === 'schools' && (
        <div>
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Escuelas Registradas en la Aplicación</h3>
          {schools.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Nombre</th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Dirección</th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Email Contacto</th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Estado</th>
                    <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {schools.map((school) => (
                    <tr key={school.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-700 font-medium">{school.name}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{school.address}</td>
                      <td className="py-3 px-4 text-sm text-blue-600 hover:underline">{school.contactEmail}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{school.status}</td>
                      <td className="py-3 px-4 text-sm">
                        <button className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded-lg text-xs">
                          Ver Detalles
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="mt-4 text-gray-600 text-center text-lg">No hay escuelas registradas.</p>
          )}
        </div>
      )}

      {activeTab === 'dataManagement' && (
        <div>
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Gestión y Visualización de Datos de la Aplicación</h3>
          <p className="text-gray-600 mb-6">
            Aquí puede inspeccionar el estado actual de los datos y resetearlos a los valores de prueba iniciales.
          </p>
          <button
            onClick={onResetData} // This calls the resetAllData in App.tsx
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75 mb-8"
            aria-label="Resetear todos los datos de prueba"
          >
            Resetear Todos los Datos de Prueba
          </button>

          <div className="space-y-6">
            <DataViewer title="Estudiantes" data={students} fileName="estudiantes.csv" />
            <DataViewer title="Notas" data={grades} fileName="notas.csv" />
            <DataViewer title="Asistencia" data={attendance} fileName="asistencia.csv" />
            <DataViewer title="Actividades de Profesor" data={teacherActivities} fileName="actividades_profesor.csv" />
            <DataViewer title="Evaluaciones Detalladas" data={assignments} fileName="evaluaciones_detalladas.csv" />
          </div>
        </div>
      )}

      {activeTab === 'systemLogs' && (
        <div>
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Logs del Sistema (Simulado)</h3>
          <p className="text-gray-600 mb-4">
            Visualización de entradas de log simuladas para el diagnóstico del sistema.
          </p>
          {/* System logs will use the default pre-formatted display in DataViewer */}
          <DataViewer title="Logs del Sistema" data={systemLogs} fileName="logs_sistema.txt" />
        </div>
      )}
    </div>
  );
};

export default DeveloperTools;