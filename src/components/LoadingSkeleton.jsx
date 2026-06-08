const SKELETONS = Array.from({ length: 6 }, (_, i) => i);

export default function LoadingSkeleton() {
  return (
    <ul className="grid" role="list" aria-busy="true" aria-label="Cargando gastos">
      {SKELETONS.map((i) => (
        <li key={i} className="card reveal" style={{ '--i': i % 6 }}>
          <div className="card__media">
            <div className="skeleton" />
          </div>
          <div className="card__meta">
            <div className="skeleton__line skeleton__line--short" />
            <div className="skeleton__line" />
            <div className="skeleton__line" />
          </div>
        </li>
      ))}
    </ul>
  );
}