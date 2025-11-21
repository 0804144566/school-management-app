// utils/imageUtils.ts

/**
 * Converts a File or Blob object into a Base64 Data URL string.
 * @param {File | Blob} file - The File or Blob object to convert.
 * @returns {Promise<string>} A promise that resolves with the Base64 Data URL.
 */
export const blobToBase64 = (file: File | Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};
