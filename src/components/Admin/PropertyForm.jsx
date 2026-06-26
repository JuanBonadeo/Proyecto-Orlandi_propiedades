import { useState } from 'react';
import Swal from 'sweetalert2';
import CloseIcon from '@mui/icons-material/Close';
import ImageUploader from './ImageUploader';
import PropertyPreview from './PropertyPreview';
import {
  crearPropiedad,
  actualizarPropiedad,
} from '../../services/propiedadesService';
import { uploadImageToCloudinary } from '../../services/cloudinary/cloudinaryService';
import './adminPanel.css';

const CATEGORIAS = [
  { value: 'casas', label: 'Casas' },
  { value: 'departamentos', label: 'Departamentos' },
  { value: 'locales', label: 'Locales' },
  { value: 'terrenos', label: 'Terrenos' },
  { value: 'campos', label: 'Campos' },
];

const SUBCATEGORIAS = {
  casas: ['casas', 'duplex', 'quintas', 'chacras'],
  departamentos: ['departamentos', 'monoambientes', 'ph'],
  locales: ['locales', 'oficinas', 'galpones'],
  terrenos: ['barrioscerrados', 'barriosabiertos', 'paraedificios'],
  campos: [],
};

const SUBCAT_LABEL = {
  ph: 'PH',
  barrioscerrados: 'Barrios cerrados',
  barriosabiertos: 'Barrios abiertos',
  paraedificios: 'Para edificios',
};

const capitalizar = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const labelSubcat = (s) => SUBCAT_LABEL[s] || capitalizar(s);

const usaAmbientes = (c) => ['casas', 'departamentos', 'locales'].includes(c);
const usaDormitorios = (c) => ['casas', 'departamentos'].includes(c);
const usaBanios = (c) => ['casas', 'departamentos', 'locales'].includes(c);
const usaSubcategoria = (c) => (SUBCATEGORIAS[c] || []).length > 0;

function imagenesDesdePropiedad(p) {
  if (!p) return [];
  const arr = [];
  const vistas = new Set();
  for (let i = 1; i <= 10; i++) {
    const url = p[`img${i}`];
    // Ignora campos vacíos y evita repetir la misma URL: algunas propiedades
    // viejas tienen la misma imagen cargada en varios campos img1..img10.
    if (url && !vistas.has(url)) {
      vistas.add(url);
      arr.push({ tipo: 'existente', url, id: `exist-${i}` });
    }
  }
  return arr;
}

function estadoInicial(p) {
  return {
    nombre: p?.nombre ?? '',
    precio: p?.precio != null ? String(p.precio) : '',
    categoria: p?.categoria ?? 'casas',
    subcategoria: p?.subcategoria ?? '',
    descripcion: p?.descripcion ?? '',
    ubicacion: p?.ubicacion ?? '',
    zona: p?.zona ?? '',
    superficie: p?.superficie != null ? String(p.superficie) : '',
    ambientes: p?.ambientes != null ? String(p.ambientes) : '',
    dormitorios: p?.dormitorios != null ? String(p.dormitorios) : '',
    banios: p?.banios != null ? String(p.banios) : '',
    stock: p?.stock ?? true,
    destacados: p?.destacados ?? false,
  };
}

const portadaDe = (imagenes) => {
  const primera = imagenes[0];
  if (!primera) return '';
  return primera.tipo === 'nueva' ? primera.preview : primera.url;
};

export default function PropertyForm({ propiedad, onSaved, onCancel }) {
  const esEdicion = Boolean(propiedad);
  const [form, setForm] = useState(() => estadoInicial(propiedad));
  const [imagenes, setImagenes] = useState(() => imagenesDesdePropiedad(propiedad));
  const [errors, setErrors] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [progreso, setProgreso] = useState({ actual: 0, total: 0 });

  const set = (campo) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [campo]: value }));
  };

  const onCategoria = (e) => {
    const categoria = e.target.value;
    setForm((f) => ({ ...f, categoria, subcategoria: '' }));
  };

  const validar = () => {
    const er = {};
    if (!form.nombre.trim()) er.nombre = 'Ingresá un nombre.';
    const precio = Number(form.precio);
    if (!form.precio || Number.isNaN(precio) || precio <= 0)
      er.precio = 'Ingresá un precio válido.';
    if (!form.ubicacion.trim()) er.ubicacion = 'Ingresá la ubicación.';
    if (!form.zona.trim()) er.zona = 'Ingresá la zona.';
    const sup = Number(form.superficie);
    if (form.superficie === '' || Number.isNaN(sup) || sup < 0)
      er.superficie = 'Ingresá una superficie válida.';
    if (usaSubcategoria(form.categoria) && !form.subcategoria)
      er.subcategoria = 'Elegí una subcategoría.';
    if (imagenes.length === 0) er.imagenes = 'Agregá al menos una foto.';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validar()) {
      Swal.fire({
        icon: 'warning',
        title: 'Faltan datos',
        text: 'Revisá los campos marcados en rojo.',
        timer: 2400,
        showConfirmButton: false,
      });
      return;
    }

    setGuardando(true);
    const nuevasTotal = imagenes.filter((i) => i.tipo === 'nueva').length;
    setProgreso({ actual: 0, total: nuevasTotal });
    try {
      // Subir las fotos nuevas a Cloudinary manteniendo el orden del array.
      const folder = `propiedades/${form.categoria}/${form.nombre.trim()}`;
      const urls = [];
      let subidas = 0;
      for (const img of imagenes) {
        if (img.tipo === 'existente') {
          urls.push(img.url);
        } else {
          const url = await uploadImageToCloudinary(img.file, folder);
          urls.push(url);
          subidas += 1;
          setProgreso({ actual: subidas, total: nuevasTotal });
        }
      }

      // Mapear el array ordenado a los campos planos img1..img10.
      const imgFields = {};
      for (let i = 0; i < 10; i++) {
        imgFields[`img${i + 1}`] = urls[i] || '';
      }

      const data = {
        nombre: form.nombre.trim(),
        precio: Number(form.precio),
        categoria: form.categoria,
        subcategoria: usaSubcategoria(form.categoria) ? form.subcategoria : '',
        descripcion: form.descripcion.trim(),
        ubicacion: form.ubicacion.trim(),
        zona: form.zona.trim(),
        superficie: Number(form.superficie),
        ambientes: usaAmbientes(form.categoria) ? Number(form.ambientes || 0) : 0,
        dormitorios: usaDormitorios(form.categoria)
          ? Number(form.dormitorios || 0)
          : 0,
        banios: usaBanios(form.categoria) ? Number(form.banios || 0) : 0,
        stock: Boolean(form.stock),
        destacados: Boolean(form.destacados),
        ...imgFields,
      };

      if (esEdicion) {
        await actualizarPropiedad(propiedad.id, data);
      } else {
        await crearPropiedad(data);
      }

      await Swal.fire({
        icon: 'success',
        title: esEdicion ? 'Cambios guardados' : 'Propiedad publicada',
        timer: 1600,
        showConfirmButton: false,
      });
      onSaved?.();
    } catch (err) {
      console.error('Error al guardar la propiedad:', err);
      const code = err?.code || '';
      let detalle;
      if (code === 'permission-denied' || code === 'unauthenticated') {
        detalle =
          'No tenés permisos para guardar. Cerrá sesión, volvé a entrar y verificá que las reglas de Firestore estén publicadas.';
      } else if (err?.message) {
        detalle = err.message;
      } else {
        detalle = 'Revisá tu conexión e intentá de nuevo.';
      }
      Swal.fire({
        icon: 'error',
        title: 'No se pudo guardar',
        text: `${detalle} (Los datos del formulario siguen acá.)`,
      });
    } finally {
      setGuardando(false);
      setProgreso({ actual: 0, total: 0 });
    }
  };

  const subcats = SUBCATEGORIAS[form.categoria] || [];
  const unidadSup = form.categoria === 'campos' ? 'Ha' : 'm²';

  return (
    <div className="propertyForm__layout">
      <form className="propertyForm propertyForm__main" onSubmit={handleSubmit} noValidate>
        <div className="propertyForm__head">
          <h2>{esEdicion ? 'Editar propiedad' : 'Nueva propiedad'}</h2>
          <button
            type="button"
            className="propertyForm__close"
            onClick={onCancel}
            disabled={guardando}
            aria-label="Cerrar"
            title="Cerrar"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="propertyForm__grid">
          <div className="field propertyForm__full">
            <label htmlFor="pf-nombre">Nombre *</label>
            <input
              id="pf-nombre"
              className="input"
              value={form.nombre}
              onChange={set('nombre')}
            />
            {errors.nombre && <span className="field__error">{errors.nombre}</span>}
          </div>

          <div className="field">
            <label htmlFor="pf-precio">Precio (USD) *</label>
            <input
              id="pf-precio"
              className="input"
              type="number"
              min="0"
              value={form.precio}
              onChange={set('precio')}
            />
            {errors.precio && <span className="field__error">{errors.precio}</span>}
          </div>

          <div className="field">
            <label htmlFor="pf-categoria">Categoría *</label>
            <select
              id="pf-categoria"
              className="select"
              value={form.categoria}
              onChange={onCategoria}
            >
              {CATEGORIAS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="pf-ubicacion">Ubicación *</label>
            <input
              id="pf-ubicacion"
              className="input"
              value={form.ubicacion}
              onChange={set('ubicacion')}
            />
            {errors.ubicacion && (
              <span className="field__error">{errors.ubicacion}</span>
            )}
          </div>

          <div className="field">
            <label htmlFor="pf-zona">Zona *</label>
            <input
              id="pf-zona"
              className="input"
              value={form.zona}
              onChange={set('zona')}
            />
            {errors.zona && <span className="field__error">{errors.zona}</span>}
          </div>

          <div className="field propertyForm__full">
            <label htmlFor="pf-descripcion">Descripción</label>
            <textarea
              id="pf-descripcion"
              className="textarea"
              value={form.descripcion}
              onChange={set('descripcion')}
            />
          </div>

          <h3 className="propertyForm__section">Características</h3>

          <div className="field">
            <label htmlFor="pf-superficie">Superficie ({unidadSup}) *</label>
            <input
              id="pf-superficie"
              className="input"
              type="number"
              min="0"
              value={form.superficie}
              onChange={set('superficie')}
            />
            {errors.superficie && (
              <span className="field__error">{errors.superficie}</span>
            )}
          </div>

          {usaSubcategoria(form.categoria) && (
            <div className="field">
              <label htmlFor="pf-subcategoria">Subcategoría *</label>
              <select
                id="pf-subcategoria"
                className="select"
                value={form.subcategoria}
                onChange={set('subcategoria')}
              >
                <option value="">Elegir…</option>
                {subcats.map((s) => (
                  <option key={s} value={s}>
                    {labelSubcat(s)}
                  </option>
                ))}
              </select>
              {errors.subcategoria && (
                <span className="field__error">{errors.subcategoria}</span>
              )}
            </div>
          )}

          {usaAmbientes(form.categoria) && (
            <div className="field">
              <label htmlFor="pf-ambientes">Ambientes</label>
              <input
                id="pf-ambientes"
                className="input"
                type="number"
                min="0"
                value={form.ambientes}
                onChange={set('ambientes')}
              />
            </div>
          )}

          {usaDormitorios(form.categoria) && (
            <div className="field">
              <label htmlFor="pf-dormitorios">Dormitorios</label>
              <input
                id="pf-dormitorios"
                className="input"
                type="number"
                min="0"
                value={form.dormitorios}
                onChange={set('dormitorios')}
              />
            </div>
          )}

          {usaBanios(form.categoria) && (
            <div className="field">
              <label htmlFor="pf-banios">Baños</label>
              <input
                id="pf-banios"
                className="input"
                type="number"
                min="0"
                value={form.banios}
                onChange={set('banios')}
              />
            </div>
          )}

          <h3 className="propertyForm__section">Estado</h3>
          <div className="propertyForm__checks propertyForm__full">
            <label className="checkRow">
              <input type="checkbox" checked={form.stock} onChange={set('stock')} />
              Disponible (sin tilde = vendida)
            </label>
            <label className="checkRow">
              <input
                type="checkbox"
                checked={form.destacados}
                onChange={set('destacados')}
              />
              Destacada
            </label>
          </div>

          <h3 className="propertyForm__section">Fotos *</h3>
          <div className="propertyForm__full">
            <ImageUploader images={imagenes} onChange={setImagenes} max={10} />
            {errors.imagenes && (
              <span className="field__error">{errors.imagenes}</span>
            )}
          </div>
        </div>

        <div className="propertyForm__footer">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={onCancel}
            disabled={guardando}
          >
            Cancelar
          </button>
          <button type="submit" className="btn btn--primary" disabled={guardando}>
            {guardando
              ? 'Guardando…'
              : esEdicion
              ? 'Guardar cambios'
              : 'Publicar propiedad'}
          </button>
        </div>
      </form>

      <aside className="propertyForm__aside">
        <PropertyPreview
          nombre={form.nombre}
          precio={form.precio}
          categoria={form.categoria}
          zona={form.zona}
          ubicacion={form.ubicacion}
          superficie={form.superficie}
          ambientes={form.ambientes}
          dormitorios={form.dormitorios}
          banios={form.banios}
          stock={form.stock}
          portada={portadaDe(imagenes)}
        />
      </aside>

      {guardando && (
        <div className="adminOverlay">
          <div className="adminOverlay__box">
            {progreso.total > 0
              ? `Subiendo foto ${progreso.actual} de ${progreso.total}…`
              : 'Guardando…'}
            <br />
            <small>No cierres esta ventana.</small>
          </div>
        </div>
      )}
    </div>
  );
}
