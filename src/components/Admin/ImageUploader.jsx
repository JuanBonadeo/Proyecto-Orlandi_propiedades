import { useEffect, useRef } from 'react';
import Swal from 'sweetalert2';
import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import StarIcon from '@mui/icons-material/Star';
import CloseIcon from '@mui/icons-material/Close';

const MAX_SIZE_MB = 8;

// Maneja un array ordenado de imágenes. Cada ítem es:
//   { tipo: 'existente', url }            -> ya subida (edición)
//   { tipo: 'nueva', file, preview, id }  -> archivo local pendiente
// La primera del array es la portada (se mapeará a img1 al guardar).
export default function ImageUploader({ images, onChange, max = 10 }) {
  const inputRef = useRef(null);
  const idRef = useRef(0);

  // Libera los object URLs de las imágenes nuevas al desmontar.
  useEffect(() => {
    return () => {
      images.forEach((img) => {
        if (img.tipo === 'nueva' && img.preview) URL.revokeObjectURL(img.preview);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFiles = (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = ''; // permite volver a elegir el mismo archivo
    if (!files.length) return;

    const espacio = max - images.length;
    if (espacio <= 0) {
      Swal.fire({
        icon: 'info',
        title: `Máximo ${max} fotos`,
        timer: 1800,
        showConfirmButton: false,
      });
      return;
    }

    const validos = [];
    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        Swal.fire({
          icon: 'error',
          title: 'Archivo no válido',
          text: `"${file.name}" no es una imagen.`,
          timer: 2400,
          showConfirmButton: false,
        });
        continue;
      }
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        Swal.fire({
          icon: 'error',
          title: 'Foto muy pesada',
          text: `"${file.name}" supera los ${MAX_SIZE_MB} MB.`,
          timer: 2400,
          showConfirmButton: false,
        });
        continue;
      }
      validos.push(file);
    }

    const aAgregar = validos.slice(0, espacio).map((file) => ({
      tipo: 'nueva',
      file,
      preview: URL.createObjectURL(file),
      id: `new-${idRef.current++}`,
    }));

    if (validos.length > espacio) {
      Swal.fire({
        icon: 'info',
        title: `Solo se agregaron ${espacio} (máximo ${max})`,
        timer: 2200,
        showConfirmButton: false,
      });
    }

    if (aAgregar.length) onChange([...images, ...aAgregar]);
  };

  const move = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const makeCover = (index) => {
    if (index === 0) return;
    const next = [...images];
    const [item] = next.splice(index, 1);
    next.unshift(item);
    onChange(next);
  };

  const remove = (index) => {
    const img = images[index];
    if (img.tipo === 'nueva' && img.preview) URL.revokeObjectURL(img.preview);
    onChange(images.filter((_, i) => i !== index));
  };

  const srcOf = (img) => (img.tipo === 'nueva' ? img.preview : img.url);

  return (
    <div>
      <div
        className="uploader__drop"
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
        }}
      >
        <div className="uploader__dropTitle">
          <AddPhotoAlternateOutlinedIcon /> Hacé clic para elegir fotos
        </div>
        <div className="uploader__hint">
          Hasta {max} fotos. La primera es la portada.
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={handleFiles}
        />
      </div>

      {images.length > 0 && (
        <div className="uploader__grid">
          {images.map((img, index) => (
            <div
              key={img.id || img.url}
              className={`uploader__item ${index === 0 ? 'is-cover' : ''}`}
            >
              {index === 0 && <span className="uploader__coverTag">Portada</span>}
              <img className="uploader__img" src={srcOf(img)} alt={`Foto ${index + 1}`} />
              <div className="uploader__bar">
                <button
                  type="button"
                  className="uploader__iconBtn"
                  title="Mover a la izquierda"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                >
                  <ChevronLeftIcon fontSize="small" />
                </button>
                <button
                  type="button"
                  className="uploader__iconBtn"
                  title="Usar como portada"
                  onClick={() => makeCover(index)}
                  disabled={index === 0}
                >
                  <StarIcon fontSize="small" />
                </button>
                <button
                  type="button"
                  className="uploader__iconBtn"
                  title="Mover a la derecha"
                  onClick={() => move(index, 1)}
                  disabled={index === images.length - 1}
                >
                  <ChevronRightIcon fontSize="small" />
                </button>
                <button
                  type="button"
                  className="uploader__iconBtn uploader__iconBtn--danger"
                  title="Quitar"
                  onClick={() => remove(index)}
                >
                  <CloseIcon fontSize="small" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
