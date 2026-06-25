import HomeWorkOutlinedIcon from '@mui/icons-material/HomeWorkOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import SellOutlinedIcon from '@mui/icons-material/SellOutlined';
import StarOutlineIcon from '@mui/icons-material/StarOutline';
import './adminPanel.css';

// Resumen del inventario: total / disponibles / vendidas / destacadas.
export default function AdminStats({ total, disponibles, vendidas, destacadas }) {
  const cards = [
    { key: 'total', label: 'Propiedades', value: total, icon: <HomeWorkOutlinedIcon />, tone: 'neutral' },
    { key: 'disp', label: 'Disponibles', value: disponibles, icon: <CheckCircleOutlineIcon />, tone: 'ok' },
    { key: 'sold', label: 'Vendidas', value: vendidas, icon: <SellOutlinedIcon />, tone: 'sold' },
    { key: 'star', label: 'Destacadas', value: destacadas, icon: <StarOutlineIcon />, tone: 'star' },
  ];

  return (
    <div className="adminStats">
      {cards.map((c) => (
        <div key={c.key} className={`statCard statCard--${c.tone}`}>
          <span className="statCard__icon">{c.icon}</span>
          <div className="statCard__text">
            <span className="statCard__value">{c.value}</span>
            <span className="statCard__label">{c.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
