import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import BorderOuterIcon from '@mui/icons-material/BorderOuter';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import BedOutlinedIcon from '@mui/icons-material/BedOutlined';
import BathtubOutlinedIcon from '@mui/icons-material/BathtubOutlined';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import formatearMoneda from '../../services/formatearMoneda';
import './adminPanel.css';

const capitalizar = (s) =>
  s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : '';

const usaUrbano = (c) => ['casas', 'departamentos', 'locales'].includes(c);

// Tarjeta de previsualización: refleja en vivo cómo se verá la propiedad,
// con la misma información principal que muestra el sitio público.
export default function PropertyPreview({
  nombre,
  precio,
  categoria,
  zona,
  ubicacion,
  superficie,
  ambientes,
  dormitorios,
  banios,
  stock,
  portada,
}) {
  const precioNum = Number(precio) || 0;
  const supNum = Number(superficie) || 0;
  const esCampo = categoria === 'campos';
  const precioXHa = esCampo && supNum > 0 ? Math.round(precioNum / supNum) : 0;

  return (
    <div className="preview">
      <span className="preview__tag">Vista previa</span>

      <div className="preview__card">
        <div className="preview__imgWrap">
          {portada ? (
            <img
              className={`preview__img ${!stock ? 'is-sold' : ''}`}
              src={portada}
              alt={nombre || 'Propiedad'}
            />
          ) : (
            <div className="preview__imgPlaceholder">
              <ImageOutlinedIcon />
              <span>Sin foto</span>
            </div>
          )}
          {!stock && <span className="preview__sold">Vendido</span>}
        </div>

        <div className="preview__body">
          <h4 className="preview__name">
            {nombre ? capitalizar(nombre) : 'Nombre de la propiedad'}
          </h4>

          <p className="preview__loc">
            <LocationOnOutlinedIcon fontSize="inherit" />
            <span>
              {zona ? <b>{zona.toUpperCase()}</b> : <b>ZONA</b>}
              {ubicacion ? ` | ${ubicacion}` : ''}
            </span>
          </p>

          {usaUrbano(categoria) && (
            <div className="preview__specs">
              <span><BorderOuterIcon fontSize="inherit" /> {supNum} m²</span>
              <span><DashboardOutlinedIcon fontSize="inherit" /> {Number(ambientes) || 0} amb.</span>
              <span><BedOutlinedIcon fontSize="inherit" /> {Number(dormitorios) || 0} dorm.</span>
              <span><BathtubOutlinedIcon fontSize="inherit" /> {Number(banios) || 0} baños</span>
            </div>
          )}
          {esCampo && (
            <div className="preview__specs">
              <span><BorderOuterIcon fontSize="inherit" /> {supNum} Ha</span>
            </div>
          )}
          {categoria === 'terrenos' && (
            <div className="preview__specs">
              <span><BorderOuterIcon fontSize="inherit" /> {supNum} m²</span>
            </div>
          )}

          <div className="preview__price">
            {esCampo
              ? `${formatearMoneda(precioXHa)} USD/Ha`
              : `${formatearMoneda(precioNum)} USD`}
          </div>
        </div>
      </div>
    </div>
  );
}
