import { useMemo, useState } from 'react';
import Swal from 'sweetalert2';
import formatearMoneda from '../../services/formatearMoneda';
import {
  setDisponible,
  setDestacado,
  eliminarPropiedad,
} from '../../services/propiedadesService';
import './adminPanel.css';

const CATEGORIAS = ['casas', 'departamentos', 'locales', 'terrenos', 'campos'];
const capitalizar = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : '');

const toastOk = (title) =>
  Swal.fire({
    icon: 'success',
    title,
    timer: 1400,
    showConfirmButton: false,
    toast: true,
    position: 'top-end',
  });

const toastError = (title) =>
  Swal.fire({
    icon: 'error',
    title,
    timer: 1900,
    showConfirmButton: false,
    toast: true,
    position: 'top-end',
  });

export default function PropertyList({
  propiedades,
  loading,
  onNew,
  onEdit,
  onChanged,
}) {
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('');
  const [busyId, setBusyId] = useState(null);

  const filtradas = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return propiedades.filter((p) => {
      const coincideNombre = !q || (p.nombre || '').toLowerCase().includes(q);
      const coincideCat = !categoria || p.categoria === categoria;
      return coincideNombre && coincideCat;
    });
  }, [propiedades, busqueda, categoria]);

  const toggleEstado = async (p) => {
    setBusyId(p.id);
    try {
      await setDisponible(p.id, !p.stock);
      toastOk(!p.stock ? 'Marcada como disponible' : 'Marcada como vendida');
      onChanged?.();
    } catch (err) {
      console.error(err);
      toastError('No se pudo actualizar');
    } finally {
      setBusyId(null);
    }
  };

  const toggleDestacado = async (p) => {
    setBusyId(p.id);
    try {
      await setDestacado(p.id, !p.destacados);
      toastOk(!p.destacados ? 'Agregada a destacadas' : 'Quitada de destacadas');
      onChanged?.();
    } catch (err) {
      console.error(err);
      toastError('No se pudo actualizar');
    } finally {
      setBusyId(null);
    }
  };

  const borrar = async (p) => {
    const r = await Swal.fire({
      icon: 'warning',
      title: '¿Borrar esta propiedad?',
      html: `Se va a eliminar <b>${p.nombre}</b>.<br/>Esta acción no se puede deshacer.`,
      showCancelButton: true,
      confirmButtonText: 'Sí, borrar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#dc2626',
    });
    if (!r.isConfirmed) return;

    setBusyId(p.id);
    try {
      await eliminarPropiedad(p.id);
      toastOk('Propiedad borrada');
      onChanged?.();
    } catch (err) {
      console.error(err);
      toastError('No se pudo borrar');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <div className="adminToolbar">
        <input
          className="input adminToolbar__search"
          placeholder="Buscar por nombre…"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <select
          className="select"
          style={{ maxWidth: 210 }}
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="">Todas las categorías</option>
          {CATEGORIAS.map((c) => (
            <option key={c} value={c}>
              {capitalizar(c)}
            </option>
          ))}
        </select>
        <button className="btn btn--primary" onClick={onNew}>
          + Nueva propiedad
        </button>
      </div>

      {loading ? (
        <div className="adminState">Cargando propiedades…</div>
      ) : filtradas.length === 0 ? (
        <div className="adminState">
          {propiedades.length === 0
            ? 'Todavía no hay propiedades cargadas. Tocá "Nueva propiedad" para empezar.'
            : 'No hay propiedades que coincidan con la búsqueda.'}
        </div>
      ) : (
        <div className="adminTable__wrap">
          <table className="adminTable">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Estado</th>
                <th aria-label="Acciones"></th>
              </tr>
            </thead>
            <tbody>
              {filtradas.map((p) => {
                const busy = busyId === p.id;
                return (
                  <tr key={p.id}>
                    <td data-label="Foto">
                      {p.img1 ? (
                        <img
                          className="adminTable__thumb"
                          src={p.img1}
                          alt={p.nombre}
                          loading="lazy"
                        />
                      ) : (
                        <div className="adminTable__thumb" />
                      )}
                    </td>
                    <td data-label="Nombre" className="adminTable__name">
                      {p.nombre}
                      {p.destacados && (
                        <span className="badge badge--star" style={{ marginLeft: 6 }}>
                          ★ Destacada
                        </span>
                      )}
                    </td>
                    <td data-label="Categoría">
                      <span className="badge badge--cat">{p.categoria}</span>
                    </td>
                    <td data-label="Precio">{formatearMoneda(p.precio)}</td>
                    <td data-label="Estado">
                      {p.stock ? (
                        <span className="badge badge--ok">Disponible</span>
                      ) : (
                        <span className="badge badge--sold">Vendida</span>
                      )}
                    </td>
                    <td data-label="Acciones">
                      <div className="adminTable__actions">
                        <button
                          className="btn btn--ghost btn--sm"
                          disabled={busy}
                          onClick={() => onEdit(p)}
                        >
                          Editar
                        </button>
                        <button
                          className="btn btn--ghost btn--sm"
                          disabled={busy}
                          onClick={() => toggleEstado(p)}
                        >
                          {p.stock ? 'Marcar vendida' : 'Marcar disponible'}
                        </button>
                        <button
                          className="btn btn--ghost btn--sm"
                          disabled={busy}
                          onClick={() => toggleDestacado(p)}
                        >
                          {p.destacados ? 'Quitar destaque' : 'Destacar'}
                        </button>
                        <button
                          className="btn btn--danger btn--sm"
                          disabled={busy}
                          onClick={() => borrar(p)}
                        >
                          Borrar
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
