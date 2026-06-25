import { useMemo, useState } from 'react';
import Swal from 'sweetalert2';
import Tooltip from '@mui/material/Tooltip';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SellOutlinedIcon from '@mui/icons-material/SellOutlined';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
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
    timer: 1300,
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
  onMutateLocal,
  onChanged,
}) {
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('');

  const filtradas = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return propiedades.filter((p) => {
      const coincideNombre = !q || (p.nombre || '').toLowerCase().includes(q);
      const coincideCat = !categoria || p.categoria === categoria;
      return coincideNombre && coincideCat;
    });
  }, [propiedades, busqueda, categoria]);

  // Cambio de estado disponible/vendida con actualización optimista.
  const toggleEstado = async (p) => {
    const nuevo = !p.stock;
    onMutateLocal(p.id, { stock: nuevo });
    try {
      await setDisponible(p.id, nuevo);
      toastOk(nuevo ? 'Marcada como disponible' : 'Marcada como vendida');
    } catch (err) {
      console.error(err);
      onMutateLocal(p.id, { stock: p.stock }); // revertir
      toastError('No se pudo actualizar');
    }
  };

  const toggleDestacado = async (p) => {
    const nuevo = !p.destacados;
    onMutateLocal(p.id, { destacados: nuevo });
    try {
      await setDestacado(p.id, nuevo);
      toastOk(nuevo ? 'Agregada a destacadas' : 'Quitada de destacadas');
    } catch (err) {
      console.error(err);
      onMutateLocal(p.id, { destacados: p.destacados }); // revertir
      toastError('No se pudo actualizar');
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
    try {
      await eliminarPropiedad(p.id);
      toastOk('Propiedad borrada');
      onChanged?.();
    } catch (err) {
      console.error(err);
      toastError('No se pudo borrar');
    }
  };

  return (
    <>
      <div className="adminToolbar">
        <div className="adminToolbar__search">
          <SearchIcon className="adminToolbar__searchIcon" fontSize="small" />
          <input
            className="input input--search"
            placeholder="Buscar por nombre…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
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
        <span className="adminToolbar__count">
          {filtradas.length} {filtradas.length === 1 ? 'propiedad' : 'propiedades'}
        </span>
        <button className="btn btn--primary" onClick={onNew}>
          <AddIcon fontSize="small" /> Nueva propiedad
        </button>
      </div>

      {loading ? (
        <div className="adminState">Cargando propiedades…</div>
      ) : filtradas.length === 0 ? (
        <div className="adminState">
          {propiedades.length === 0
            ? 'Todavía no hay propiedades cargadas. Tocá "Nueva propiedad" para cargar la primera.'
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
                <th className="adminTable__actionsHead">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtradas.map((p) => (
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
                      <div className="adminTable__thumb adminTable__thumb--empty">
                        <ImageOutlinedIcon fontSize="small" />
                      </div>
                    )}
                  </td>
                  <td data-label="Nombre" className="adminTable__name">
                    {p.nombre}
                  </td>
                  <td data-label="Categoría">
                    <span className="badge badge--cat">{p.categoria}</span>
                  </td>
                  <td data-label="Precio">{formatearMoneda(p.precio)}</td>
                  <td data-label="Estado">
                    <Tooltip
                      title={p.stock ? 'Tocá para marcar vendida' : 'Tocá para marcar disponible'}
                      arrow
                    >
                      <button
                        className={`statusToggle ${p.stock ? 'is-ok' : 'is-sold'}`}
                        onClick={() => toggleEstado(p)}
                      >
                        {p.stock ? (
                          <CheckCircleIcon fontSize="small" />
                        ) : (
                          <SellOutlinedIcon fontSize="small" />
                        )}
                        {p.stock ? 'Disponible' : 'Vendida'}
                      </button>
                    </Tooltip>
                  </td>
                  <td data-label="Acciones">
                    <div className="adminTable__actions">
                      <Tooltip title="Editar" arrow>
                        <button
                          className="iconBtn"
                          onClick={() => onEdit(p)}
                          aria-label="Editar"
                        >
                          <EditOutlinedIcon fontSize="small" />
                        </button>
                      </Tooltip>
                      <Tooltip title={p.destacados ? 'Quitar de destacadas' : 'Destacar'} arrow>
                        <button
                          className={`iconBtn ${p.destacados ? 'iconBtn--star' : ''}`}
                          onClick={() => toggleDestacado(p)}
                          aria-label="Destacar"
                        >
                          {p.destacados ? (
                            <StarIcon fontSize="small" />
                          ) : (
                            <StarBorderIcon fontSize="small" />
                          )}
                        </button>
                      </Tooltip>
                      <Tooltip title="Borrar" arrow>
                        <button
                          className="iconBtn iconBtn--danger"
                          onClick={() => borrar(p)}
                          aria-label="Borrar"
                        >
                          <DeleteOutlineIcon fontSize="small" />
                        </button>
                      </Tooltip>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
