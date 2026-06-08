export default function SortControl({ value, onChange }) {
  return (
    <div className="sort">
      <label className="sort__label" htmlFor="sort">Ordenar</label>
      <select
        id="sort"
        className="sort__select"
        value={value || 'none'}
        onChange={(e) => onChange(e.target.value === 'none' ? null : e.target.value)}
      >
        <option value="none">Sin orden</option>
        <option value="fecha-desc">Fecha · más reciente</option>
        <option value="fecha-asc">Fecha · más antigua</option>
        <option value="monto-desc">Monto · mayor a menor</option>
        <option value="monto-asc">Monto · menor a mayor</option>
      </select>
    </div>
  );
}