import GastoCard from './GastoCard';

export default function GastoList({ gastos, onEdit, onDelete, editingId }) {
  if (gastos.length === 0) {
    return (
      <p className="catalogue__more">
        <em>Sin entradas todavía.</em> Agregá un gasto arriba, o cambiá el filtro.
        Cuando json-server responda con la lista, las placas se imprimirán acá.
      </p>
    );
  }
  return (
    <ul className="grid" role="list" aria-label="Lista de gastos">
      {gastos.map((g, i) => (
        <GastoCard
          key={g.id}
          gasto={g}
          onEdit={onEdit}
          onDelete={onDelete}
          isEditing={editingId === g.id}
          index={i}
        />
      ))}
    </ul>
  );
}