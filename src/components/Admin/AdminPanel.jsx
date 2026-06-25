import { useCallback, useEffect, useMemo, useState } from 'react';
import Swal from 'sweetalert2';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import { useAuth } from '../../context/AuthContext';
import { getPropiedades } from '../../services/propiedadesService';
import AdminStats from './AdminStats';
import PropertyList from './PropertyList';
import PropertyForm from './PropertyForm';
import './adminPanel.css';

export default function AdminPanel() {
  const { user, logout } = useAuth();
  const [propiedades, setPropiedades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vista, setVista] = useState('list'); // 'list' | 'form'
  const [editando, setEditando] = useState(null);

  const cargar = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getPropiedades();
      data.sort((a, b) => (a.nombre || '').localeCompare(b.nombre || ''));
      setPropiedades(data);
    } catch (err) {
      console.error('Error al cargar propiedades:', err);
      Swal.fire({
        icon: 'error',
        title: 'No se pudieron cargar las propiedades',
        text: 'Revisá tu conexión e intentá de nuevo.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  // Actualización optimista en memoria: permite que toggles de estado/destaque
  // se vean al instante y que el resumen se recalcule sin recargar.
  const onMutateLocal = useCallback((id, cambios) => {
    setPropiedades((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...cambios } : p))
    );
  }, []);

  const stats = useMemo(() => {
    const total = propiedades.length;
    const disponibles = propiedades.filter((p) => p.stock).length;
    const destacadas = propiedades.filter((p) => p.destacados).length;
    return { total, disponibles, vendidas: total - disponibles, destacadas };
  }, [propiedades]);

  const nuevo = () => {
    setEditando(null);
    setVista('form');
    window.scrollTo(0, 0);
  };

  const editar = (p) => {
    setEditando(p);
    setVista('form');
    window.scrollTo(0, 0);
  };

  const volver = () => {
    setVista('list');
    setEditando(null);
  };

  const guardado = () => {
    volver();
    cargar();
  };

  return (
    <div className="admin">
      <header className="adminPanel__header">
        <h1 className="adminPanel__title">Orlandi Propiedades · Administración</h1>
        <span className="adminPanel__user">{user?.email}</span>
        <button className="btn btn--ghost" onClick={logout}>
          <LogoutOutlinedIcon fontSize="small" /> Cerrar sesión
        </button>
      </header>

      <div className="adminPanel__body">
        {vista === 'list' ? (
          <>
            <AdminStats
              total={stats.total}
              disponibles={stats.disponibles}
              vendidas={stats.vendidas}
              destacadas={stats.destacadas}
            />
            <PropertyList
              propiedades={propiedades}
              loading={loading}
              onNew={nuevo}
              onEdit={editar}
              onMutateLocal={onMutateLocal}
              onChanged={cargar}
            />
          </>
        ) : (
          <PropertyForm propiedad={editando} onSaved={guardado} onCancel={volver} />
        )}
      </div>
    </div>
  );
}
