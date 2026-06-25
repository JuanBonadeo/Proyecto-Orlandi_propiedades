// Capa única de acceso a la colección `propiedades` en Firestore.
// Toda lectura/escritura del panel pasa por acá. Devuelve datos adaptados
// ({ id, ...data }). Los errores se propagan (throw) para que el componente
// muestre el feedback al usuario.

import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { db } from './firebase/firebaseConfig';

const COL = 'propiedades';

export const getPropiedades = async () => {
  const snap = await getDocs(collection(db, COL));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getPropiedad = async (id) => {
  const snap = await getDoc(doc(db, COL, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

// Crea con id autogenerado. `data` debe venir validada y con img1..img10 mapeadas.
export const crearPropiedad = async (data) => {
  const ref = await addDoc(collection(db, COL), data);
  return ref.id;
};

// Actualiza por id existente conservando la identidad (no crea duplicados).
export const actualizarPropiedad = async (id, data) => {
  await updateDoc(doc(db, COL, id), data);
};

// Borra el documento. No elimina las imágenes en Cloudinary (requiere API secret).
export const eliminarPropiedad = async (id) => {
  await deleteDoc(doc(db, COL, id));
};

// Atajo: cambia solo el estado disponible/vendida.
export const setDisponible = async (id, disponible) => {
  await updateDoc(doc(db, COL, id), { stock: disponible });
};

// Atajo: cambia solo el destaque.
export const setDestacado = async (id, destacado) => {
  await updateDoc(doc(db, COL, id), { destacados: destacado });
};
