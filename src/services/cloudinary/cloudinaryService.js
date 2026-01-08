// Cloudinary Service
// Este servicio proporciona utilidades para trabajar con Cloudinary

// import { v2 as cloudinary } from 'cloudinary';

// Configurar Cloudinary (usar variables de entorno)
export const cloudinaryConfig = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
  apiKey: import.meta.env.VITE_CLOUDINARY_API_KEY
};

/**
 * Genera una URL optimizada de Cloudinary para una imagen
 * @param {string} publicId - Public ID de la imagen en Cloudinary
 * @param {object} options - Opciones de transformación
 * @returns {string} - URL optimizada
 * 
 * @example
 * // Ancho máximo 800px, calidad automática
 * getCloudinaryUrl('orlandi/propiedades/casas/casa1/image1', {
 *   width: 800,
 *   crop: 'scale',
 *   quality: 'auto'
 * })
 */
export function getCloudinaryUrl(publicId, options = {}) {
  const {
    width,
    height,
    crop = 'fill',
    quality = 'auto',
    format = 'auto',
    fetchFormat = 'auto'
  } = options;

  let url = `https://res.cloudinary.com/${cloudinaryConfig.cloudName}/image/upload/`;
  
  // Agregar transformaciones
  const transformations = [];
  
  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`);
  if (crop) transformations.push(`c_${crop}`);
  if (quality) transformations.push(`q_${quality}`);
  if (format) transformations.push(`f_${format}`);
  
  if (transformations.length > 0) {
    url += transformations.join(',') + '/';
  }
  
  url += publicId;
  
  if (fetchFormat) {
    url += `.${fetchFormat}`;
  }
  
  return url;
}

/**
 * Sube una imagen a Cloudinary desde el cliente (requiere upload preset)
 * @param {File} file - Archivo de imagen
 * @param {string} folder - Carpeta destino en Cloudinary
 * @returns {Promise<string>} - URL segura de la imagen en Cloudinary
 */
export async function uploadImageToCloudinary(file, folder = 'orlandi') {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);
  formData.append('folder', folder);

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/upload`,
      {
        method: 'POST',
        body: formData
      }
    );

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status}`);
    }

    const data = await response.json();
    return data.secure_url;
  } catch (error) {
    console.error('Error uploading to Cloudinary:', error);
    throw error;
  }
}

/**
 * Transforma URL de Firebase a Cloudinary
 * @param {string} firebaseUrl - URL de Firebase Storage
 * @param {object} mapping - Mapeo de URLs (cloudinary-url-mapping.json)
 * @returns {string} - URL de Cloudinary o URL original si no encuentra
 */
export function transformFirebaseToCloudinary(firebaseUrl, mapping = {}) {
  return mapping[firebaseUrl] || firebaseUrl;
}

export default {
  cloudinaryConfig,
  getCloudinaryUrl,
  uploadImageToCloudinary,
  transformFirebaseToCloudinary
};
