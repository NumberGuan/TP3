import CategoryArt from './CategoryArt';

const fmt = (n) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(n || 0);

const fmtDate = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
};

export default function GastoCard({ gasto, onEdit, onDelete, isEditing }) {
  return (
    <li className="card reveal" style={{ '--i': 0 }} data-categoria={gasto.categoria}>
      <div className="card__media" aria-hidden="true">
        <div className="print">
          <CategoryArt category={gasto.categoria} />
        </div>
      </div>
      <div className="card__meta">
        <p className="card__tag">
          {gasto.categoria.charAt(0).toUpperCase() + gasto.categoria.slice(1)} ·
          <span className="gasto-card__monto"> {fmt(gasto.monto)}</span>
        </p>
        <h3 className="card__name">{gasto.descripcion}</h3>
        <p className="card__line gasto-card__date">{fmtDate(gasto.fecha)}</p>
        <div className="card__actions">
          <button
            type="button"
            className="btn btn--text"
            onClick={() => onEdit(gasto)}
            disabled={isEditing}
            aria-label={`Editar ${gasto.descripcion}`}
          >
            Editar
          </button>
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => {
              if (window.confirm(`¿Eliminar "${gasto.descripcion}"?`)) {
                onDelete(gasto.id);
              }
            }}
            aria-label={`Eliminar ${gasto.descripcion}`}
          >
            Eliminar
          </button>
        </div>
      </div>
    </li>
  );
}