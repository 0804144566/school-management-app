// components/TeacherChecklist.tsx
import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { TeacherActivity, TimeBlock } from '../types';
import { TEACHER_CHECKLIST_ACTIVITIES } from '../constants'; // Predefined activities
import { blobToBase64 } from '../src/utils/imageUtils'; // Import utility for image conversion

interface TeacherChecklistProps {
  teacherId: string;
  teacherActivities: TeacherActivity[];
  onUpdateActivities: (activities: TeacherActivity[]) => void; // This callback now expects to handle API calls
}

/**
 * Helper to generate a unique temporary ID for a new activity record in the UI.
 * The backend will generate a real ID when saved.
 */
const generateUniqueTempId = (): string => `TEMP-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

/**
 * Helper to generate a stable hash for a template activity's content.
 * Used for matching template activities with existing persistent ones.
 */
const getTemplateContentHash = (timeBlock: TimeBlock, activityText: string): string => {
  return btoa(encodeURIComponent(`${timeBlock}-${activityText}`)).substring(0, 20);
};

// New type for local changes, including image URL
interface LocalActivityChanges {
    checked?: boolean;
    imageUrl?: string | null; // null to indicate removal
}

/**
 * `TeacherChecklist` component for teachers to manage their daily activities checklist.
 * @param {TeacherChecklistProps} props - The props for the TeacherChecklist component.
 * @param {string} props.teacherId - The ID of the currently logged-in teacher.
 * @param {TeacherActivity[]} props.teacherActivities - All teacher activities from global state.
 * @param {(activities: TeacherActivity[]) => void} props.onUpdateActivities - Callback to update global teacher activities state (now makes API calls).
 */
const TeacherChecklist: React.FC<TeacherChecklistProps> = ({ teacherId, teacherActivities, onUpdateActivities }) => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  // Local state to manage checkbox and image changes *before* saving
  const [localChanges, setLocalChanges] = useState<Record<string, LocalActivityChanges>>({});

  // Refs for hidden file inputs
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  // State for camera modal
  const [showCameraModal, setShowCameraModal] = useState<boolean>(false);
  const [showPhotoOptionsModal, setShowPhotoOptionsModal] = useState<boolean>(false);
  const [currentActivityIdForPhoto, setCurrentActivityIdForPhoto] = useState<string | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // This memoized value represents the *current global state* for the selected day and teacher,
  // augmented with template activities (which get unique temporary IDs if not yet in global state).
  // This serves as the "initial" state for comparison with local changes.
  const currentDayGlobalActivities = useMemo(() => {
    const activitiesMap = new Map<string, TeacherActivity>();

    // 1. Process existing activities for the selected date and teacher from global state
    teacherActivities.filter(ta => ta.teacherId === teacherId && ta.date === selectedDate)
        .forEach(ea => {
            const contentHash = getTemplateContentHash(ea.timeBlock, ea.activity);
            activitiesMap.set(contentHash, { ...ea }); // Store a copy
        });

    // 2. Overlay or add activities from the predefined template
    TEACHER_CHECKLIST_ACTIVITIES.forEach((templateActivity, index) => {
        const contentHash = getTemplateContentHash(templateActivity.timeBlock, templateActivity.activity);
        
        if (activitiesMap.has(contentHash)) {
            // If a persistent activity for this template item exists, use its ID,
            // but ensure `activity` text matches template's original, and default `checked` to its saved state
            const existing = activitiesMap.get(contentHash)!;
            activitiesMap.set(contentHash, {
                ...existing, // Keep persistent ID, date, teacherId
                timeBlock: templateActivity.timeBlock, // Ensure timeBlock is from template (should match)
                activity: templateActivity.activity,   // Ensure activity text is from template (should match)
                // `checked` and `imageUrl` will be read from `existing`
            });
        } else {
            // If no persistent activity exists, add a temporary one for the UI based on the template
            activitiesMap.set(contentHash, {
                id: generateUniqueTempId(), // Temporary ID for UI management before saving
                teacherId: teacherId,
                date: selectedDate,
                timeBlock: templateActivity.timeBlock,
                activity: templateActivity.activity,
                checked: false,
                imageUrl: undefined,
            });
        }
    });

    // Convert map values to an array and sort by TimeBlock order
    return Array.from(activitiesMap.values()).sort((a, b) =>
        Object.values(TimeBlock).indexOf(a.timeBlock) - Object.values(TimeBlock).indexOf(b.timeBlock)
    );
  }, [teacherActivities, teacherId, selectedDate]); // Depend on global activities, teacherId, and selectedDate

  // Effect to (re-)initialize localChanges when the reference global activities for the day change.
  // This ensures local state reflects the actual saved state for the current view.
  useEffect(() => {
    const initialStates: Record<string, LocalActivityChanges> = {};
    currentDayGlobalActivities.forEach(activity => {
      initialStates[activity.id] = { 
        checked: activity.checked, 
        imageUrl: activity.imageUrl 
      };
    });
    setLocalChanges(initialStates);
  }, [currentDayGlobalActivities]);

  // Group activities by time block for display, prioritizing localChanges for current UI status
  const groupedActivities = useMemo(() => {
    const groups: { [key in TimeBlock]?: TeacherActivity[] } = {};
    Object.values(TimeBlock).forEach(block => {
      groups[block] = currentDayGlobalActivities
        .filter(activity => activity.timeBlock === block)
        .map(activity => ({
          ...activity,
          // Prioritize local state if present, otherwise use the global state's checked status
          checked: localChanges[activity.id]?.checked ?? activity.checked,
          imageUrl: localChanges[activity.id]?.imageUrl ?? activity.imageUrl,
        }));
    });
    return groups;
  }, [currentDayGlobalActivities, localChanges]); // Depend on both global activities and local state

  // Handle local checkbox change
  const handleActivityChange = useCallback((activityId: string, checked: boolean) => {
    setLocalChanges(prev => ({
      ...prev,
      [activityId]: { ...prev[activityId], checked },
    }));
  }, []);

  // Handle image file selection
  const handleImageFileChange = useCallback(async (activityId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const base64Image = await blobToBase64(file);
        setLocalChanges(prev => ({
          ...prev,
          [activityId]: { ...prev[activityId], imageUrl: base64Image },
        }));
      } catch (error) {
        console.error("Error al convertir la imagen:", error);
        alert("Hubo un error al cargar la imagen.");
      }
    }
    // Ensure the input value is cleared, regardless of file selection success or cancellation
    if (fileInputRefs.current[activityId]) {
      fileInputRefs.current[activityId]!.value = ''; // Reset file input
    }
    setShowPhotoOptionsModal(false); // Close options modal
  }, []);

  // Handle removing image
  const handleRemoveImage = useCallback((activityId: string) => {
    setLocalChanges(prev => ({
      ...prev,
      [activityId]: { ...prev[activityId], imageUrl: null }, // Set to null to indicate removal
    }));
    // Reset the input value (important if a file was previously selected)
    if (fileInputRefs.current[activityId]) {
      fileInputRefs.current[activityId]!.value = '';
    }
  }, []);

  // Helper to determine if a specific activity has pending changes
  const hasPendingChanges = useCallback((activityItem: TeacherActivity) => {
    const originalActivity = currentDayGlobalActivities.find(a => a.id === activityItem.id);
    const initialChecked = originalActivity?.checked ?? false;
    const initialImageUrl = originalActivity?.imageUrl ?? undefined;

    const currentLocalChecked = localChanges[activityItem.id]?.checked ?? initialChecked;
    const currentLocalImageUrl = localChanges[activityItem.id]?.imageUrl ?? initialImageUrl;

    // Check for changes in checked status or image URL
    return currentLocalChecked !== initialChecked || currentLocalImageUrl !== initialImageUrl;
  }, [currentDayGlobalActivities, localChanges]);

  // Helper to determine if ANY activity in a given block has pending changes
  const hasAnyPendingChangesInBlock = useCallback((block: TimeBlock) => {
    const activitiesInBlock = groupedActivities[block];
    if (!activitiesInBlock) return false;
    return activitiesInBlock.some(activityItem => hasPendingChanges(activityItem));
  }, [groupedActivities, hasPendingChanges]);

  // Handle saving all changes within a time block
  const handleSaveTimeBlock = useCallback(async (blockToSave: TimeBlock) => {
    const activitiesToProcess = groupedActivities[blockToSave];
    if (!activitiesToProcess || activitiesToProcess.length === 0) {
      alert('No hay actividades en este bloque para guardar.');
      return;
    }

    let changesMade = false;
    const activitiesToUpdateInGlobalState: TeacherActivity[] = [];

    for (const activityInCurrentView of activitiesToProcess) {
      if (!hasPendingChanges(activityInCurrentView)) {
        continue; // Skip if no changes
      }

      changesMade = true;
      const newCheckedStatus = localChanges[activityInCurrentView.id]?.checked ?? activityInCurrentView.checked;
      const newImageUrl = localChanges[activityInCurrentView.id]?.imageUrl ?? activityInCurrentView.imageUrl;

      const updatedActivityData: TeacherActivity = {
        ...activityInCurrentView, // Take original content
        checked: newCheckedStatus,
        imageUrl: newImageUrl === null ? undefined : newImageUrl, // Convert null to undefined for backend
      };

      activitiesToUpdateInGlobalState.push(updatedActivityData);
    }

    if (!changesMade) {
        alert('No hay cambios pendientes en este bloque para guardar.');
        return;
    }

    // Call the onUpdateActivities callback in App.tsx to handle the API calls
    await onUpdateActivities(activitiesToUpdateInGlobalState); 
    alert(`Cambios en el bloque "${blockToSave}" guardados con éxito.`);

  }, [groupedActivities, hasPendingChanges, onUpdateActivities, localChanges]);

  // --- Camera Functionality ---
  const startCamera = useCallback(async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraStream(stream);
    } catch (err) {
      console.error("Error al acceder a la cámara:", err);
      setCameraError("No se pudo acceder a la cámara. Por favor, asegúrese de que los permisos estén habilitados.");
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
      setCameraError(null);
    }
  }, [cameraStream]);

  const handleCapturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current && currentActivityIdForPhoto) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = canvas.toDataURL('image/png'); // Get Base64 image
        setLocalChanges(prev => ({
          ...prev,
          [currentActivityIdForPhoto]: { ...prev[currentActivityIdForPhoto], imageUrl: imageData },
        }));
      }
    }
    setShowCameraModal(false);
    stopCamera();
  }, [currentActivityIdForPhoto, stopCamera]);

  const handleCloseCameraModal = useCallback(() => {
    setShowCameraModal(false);
    stopCamera();
  }, [stopCamera]);

  useEffect(() => {
    if (showCameraModal) {
      startCamera();
    } else {
      stopCamera();
    }
    // Cleanup on unmount
    return () => {
      stopCamera();
    };
  }, [showCameraModal, startCamera, stopCamera]);

  // Handler for opening the photo options modal
  const handleOpenPhotoOptions = useCallback((activityId: string) => {
    setCurrentActivityIdForPhoto(activityId);
    setShowPhotoOptionsModal(true);
  }, []);

  // Handler for "Take Photo with Camera" option
  const handleTakePhotoFromOptions = useCallback(() => {
    setShowPhotoOptionsModal(false);
    setShowCameraModal(true);
  }, []);

  // Handler for "Upload from File" option (just triggers the hidden input)
  const handleUploadFromFileFromOptions = useCallback(() => {
    if (currentActivityIdForPhoto && fileInputRefs.current[currentActivityIdForPhoto]) {
      fileInputRefs.current[currentActivityIdForPhoto]?.click();
    }
    setShowPhotoOptionsModal(false);
  }, [currentActivityIdForPhoto]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-6 text-gray-800">Mi Checklist Diario de Actividades</h2>

      <div className="mb-6">
        <label htmlFor="checklist-date" className="block text-gray-700 text-sm font-bold mb-2">
          Seleccionar Fecha:
        </label>
        <input
          type="date"
          id="checklist-date"
          className="shadow border rounded-lg py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400
                     bg-white" // Keep white for this date input
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          max={new Date().toISOString().split('T')[0]} // Cannot select future dates
          aria-label="Seleccionar fecha para el checklist"
        />
      </div>

      <div className="space-y-6">
        {Object.values(TimeBlock).map(block => {
          const activitiesInBlock = groupedActivities[block];
          // Only render a block if there are activities defined for it in the template or saved activities
          if (!activitiesInBlock || activitiesInBlock.length === 0) {
            return null;
          }
          return (
            <div key={block} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h3 className="text-lg font-bold text-gray-800 mb-3">{block}</h3>
              <ul className="space-y-2 mb-4">
                {activitiesInBlock.map((activityItem) => (
                  <li key={activityItem.id} className="flex flex-col py-2 border-b last:border-b-0 border-gray-100">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id={`activity-${activityItem.id}`}
                        checked={localChanges[activityItem.id]?.checked ?? activityItem.checked}
                        onChange={(e) => handleActivityChange(activityItem.id, e.target.checked)}
                        className="form-checkbox h-5 w-5 text-blue-600 rounded mr-3 flex-shrink-0"
                        aria-label={activityItem.activity}
                      />
                      <label htmlFor={`activity-${activityItem.id}`} className="text-gray-700 flex-grow text-base cursor-pointer">
                        {activityItem.activity.replace(/✅ /g, '')} {/* Remove existing checkmark for cleaner display */}
                      </label>
                    </div>
                    {/* Image Management Section */}
                    <div className="mt-2 ml-8 flex flex-wrap items-center gap-2 text-sm">
                      <input
                        type="file"
                        accept="image/png, image/jpeg, image/gif"
                        ref={el => { fileInputRefs.current[activityItem.id] = el; }}
                        onChange={(e) => handleImageFileChange(activityItem.id, e)}
                        className="hidden" // Hide the default file input
                        id={`file-input-${activityItem.id}`}
                        aria-label={`Seleccionar imagen para la actividad ${activityItem.activity.replace(/✅ /g, '')}`}
                      />
                      
                      <button
                        onClick={() => handleOpenPhotoOptions(activityItem.id)}
                        className="flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors duration-200 text-xs font-medium"
                        aria-label={`Adjuntar foto a ${activityItem.activity.replace(/✅ /g, '')}`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175m4.358-1.04a9.006 9.006 0 0 0 1.022-.843m-4.243 5.353v.537m-1.78-3.907a4.5 4.5 0 0 0-3.212 1.87L3 11.4l-.547 2.659m4.849-4.25L11.19 2.25M9.75 8.625c.504-.008 1.02-.002 1.536.022M7.5 14.435v4.36a3.533 3.533 0 0 0 3.533 3.533h3.034a3.533 3.533 0 0 0 3.533-3.533V14.435m-8.973-10.077L14.267 17.25m-4.047-5.424h4.047m-6.78 0v.616l2.126 1.117v-.616m-6.78 0H4.5M10.5 14.435L9 16.5H7.5m10.5-.78v.616l2.126 1.117v-.616m-6.78 0h.008z" />
                        </svg>
                        <span>Adjuntar Foto</span>
                      </button>
                      
                      {(activityItem.imageUrl || localChanges[activityItem.id]?.imageUrl) && (
                        <div className="flex items-center space-x-2 mt-2 md:mt-0">
                          <img
                            src={localChanges[activityItem.id]?.imageUrl || activityItem.imageUrl || ''}
                            alt="Vista previa de la actividad"
                            className="w-10 h-10 object-cover rounded-md border border-gray-300"
                          />
                          <button
                            onClick={() => handleRemoveImage(activityItem.id)}
                            className="text-red-600 hover:text-red-800 transition-colors duration-200"
                            aria-label={`Remover foto de ${activityItem.activity.replace(/✅ /g, '')}`}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.925a2.25 2.25 0 0 1-2.244-2.077L4.747 5.91a2.25 2.25 0 0 1-.346-1.102c.004-.85.65-1.532 1.5-1.532H18.25c.85 0 1.5.682 1.5 1.532 0 .387-.137.75-.346 1.102Z" />
                            </svg>
                          </button>
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleSaveTimeBlock(block)}
                disabled={!hasAnyPendingChangesInBlock(block)} // Disable if no changes in this block
                className={`w-full px-4 py-2 text-sm font-bold rounded-lg transition duration-200 ease-in-out
                  ${hasAnyPendingChangesInBlock(block)
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  }`}
                aria-label={`Guardar cambios en el bloque ${block}`}
              >
                Guardar Cambios en este Bloque
              </button>
            </div>
          );
        })}
      </div>
      {Object.values(TimeBlock).every(block => !groupedActivities[block] || groupedActivities[block]!.length === 0) && (
        <p className="mt-4 text-gray-600 text-center text-lg">No hay actividades de checklist definidas para esta fecha.</p>
      )}

      {/* Photo Upload Options Modal */}
      {showPhotoOptionsModal && (
        <div
          className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-options-title"
        >
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full">
            <h3 id="photo-options-title" className="text-xl font-bold text-gray-800 mb-4 text-center">
              Opciones de Foto
            </h3>
            <div className="flex flex-col space-y-4">
              <button
                onClick={handleUploadFromFileFromOptions}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                aria-label="Subir foto desde archivo"
              >
                Subir desde archivo
              </button>
              <button
                onClick={handleTakePhotoFromOptions}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-400"
                aria-label="Tomar foto con cámara"
              >
                Tomar foto con cámara
              </button>
              <button
                onClick={() => setShowPhotoOptionsModal(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
                aria-label="Cancelar opciones de foto"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Camera Modal */}
      {showCameraModal && (
        <div
          className="fixed inset-0 bg-black flex flex-col items-center justify-center p-4 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="camera-modal-title"
        >
          <h3 id="camera-modal-title" className="text-xl font-bold text-white mb-4">
            Tomar Foto para la Actividad
          </h3>
          <div className="relative w-full max-w-3xl h-full max-h-[70vh] bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center">
            {cameraError ? (
              <p className="text-red-400 text-center p-4">{cameraError}</p>
            ) : (
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover"></video>
            )}
            <canvas ref={canvasRef} className="hidden"></canvas> {/* Hidden canvas for capturing image */}
          </div>
          <div className="flex space-x-4 mt-6">
            <button
              onClick={handleCapturePhoto}
              disabled={!cameraStream}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
              aria-label="Capturar foto"
            >
              Tomar Foto
            </button>
            <button
              onClick={handleCloseCameraModal}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-6 rounded-full transition duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
              aria-label="Cancelar"
            >
            Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherChecklist;