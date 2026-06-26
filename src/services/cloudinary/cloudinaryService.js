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
  const cloudName = cloudinaryConfig.cloudName;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  // Configuración faltante: típico en producción si no se cargaron las
  // variables de entorno VITE_CLOUDINARY_* en el hosting.
  if (!cloudName || !uploadPreset) {
    throw new Error(
      'Cloudinary no está configurado: faltan VITE_CLOUDINARY_CLOUD_NAME y/o VITE_CLOUDINARY_UPLOAD_PRESET.'
    );
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', uploadPreset);
  formData.append('folder', folder);

  let response;
  try {
    response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      { method: 'POST', body: formData }
    );
  } catch (networkError) {
    console.error('Error de red al subir a Cloudinary:', networkError);
    throw new Error('No se pudo conectar con Cloudinary. Revisá la conexión.');
  }

  if (!response.ok) {
    // Cloudinary devuelve el motivo real en { error: { message } }.
    let detalle = `HTTP ${response.status}`;
    try {
      const errData = await response.json();
      if (errData?.error?.message) detalle = errData.error.message;
    } catch (_) {
      /* respuesta sin cuerpo JSON */
    }
    console.error('Cloudinary rechazó la subida:', detalle);
    throw new Error(`Cloudinary rechazó la imagen: ${detalle}`);
  }

  const data = await response.json();
  return data.secure_url;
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
