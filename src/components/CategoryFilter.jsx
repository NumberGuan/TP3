export default function CategoryFilter({ categorias, active, onChange, counts }) {
  const total = counts.all || 0;
  return (
    <>
      <div className="filters" role="group" aria-label="Filtrar gastos por categoría">
        <button
          type="button"
          className={`chip ${active === 'all' ? 'is-active' : ''}`}
          data-filter="all"
          aria-pressed={active === 'all'}
          onClick={() => onChange('all')}
        >
          Todas<span className="chip__n">{total}</span>
        </button>
        {categorias.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`chip ${active === c.nombre ? 'is-active' : ''}`}
            data-filter={c.nombre}
            aria-pressed={active === c.nombre}
            onClick={() => onChange(c.nombre)}
          >
            {c.nombre.charAt(0).toUpperCase() + c.nombre.slice(1)}
            <span className="chip__n">{counts[c.nombre] || 0}</span>
          </button>
        ))}
      </div>
      <p className="filters__status" aria-live="polite" data-empty="No hay gastos en esa categoría.">
        {active === 'all'
          ? `Mostrando las ${total} entradas del libro.`
          : `Filtrando por ${active}. ${counts[active] || 0} ${(counts[active] || 0) === 1 ? 'entrada' : 'entradas'}.`}
      </p>
    </>
  );
}