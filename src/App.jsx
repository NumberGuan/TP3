import { useMemo, useState } from 'react';
import { useGastos } from './hooks/useGastos';
import { useDebounce } from './hooks/useDebounce';
import { useGlyphRotator } from './hooks/useGlyphRotator';
import Masthead from './components/Masthead';
import SummaryStats from './components/SummaryStats';
import CategoryFilter from './components/CategoryFilter';
import SortControl from './components/SortControl';
import GastoForm from './components/GastoForm';
import GastoList from './components/GastoList';
import LoadingSkeleton from './components/LoadingSkeleton';
import ErrorAlert from './components/ErrorAlert';
import Colophon from './components/Colophon';

export default function App() {
  useGlyphRotator();
  const { gastos, categorias, loading, error, addGasto, removeGasto, editGasto, retry } = useGastos();
  const [filterCategoria, setFilterCategoria] = useState('all');
  const [sortBy, setSortBy] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const debouncedFilter = useDebounce(filterCategoria, 150);

  const editing = useMemo(
    () => (editingId ? gastos.find((g) => g.id === editingId) : null),
    [editingId, gastos]
  );

  const counts = useMemo(() => {
    const c = { all: gastos.length };
    for (const g of gastos) c[g.categoria] = (c[g.categoria] || 0) + 1;
    return c;
  }, [gastos]);

  const gastosFiltrados = useMemo(() => {
    const base = debouncedFilter === 'all'
      ? gastos
      : gastos.filter((g) => g.categoria === debouncedFilter);
    if (!sortBy) return base;
    const [field, dir] = sortBy.split('-');
    const sign = dir === 'asc' ? 1 : -1;
    return [...base].sort((a, b) => {
      if (field === 'monto') return (a.monto - b.monto) * sign;
      if (field === 'fecha') return a.fecha.localeCompare(b.fecha) * sign;
      return 0;
    });
  }, [gastos, debouncedFilter, sortBy]);

  const filtered = debouncedFilter !== 'all';

  const total = useMemo(
    () => gastosFiltrados.reduce((sum, g) => sum + g.monto, 0),
    [gastosFiltrados]
  );

  const gastoMasAlto = useMemo(() => {
    if (gastosFiltrados.length === 0) return null;
    return gastosFiltrados.reduce((max, g) => (g.monto > max.monto ? g : max), gastosFiltrados[0]);
  }, [gastosFiltrados]);

  const handleSubmit = async (data) => {
    if (editing) {
      await editGasto(editing.id, data);
      setEditingId(null);
    } else {
      await addGasto(data);
    }
  };

  const handleEdit = (g) => {
    setEditingId(g.id);
    document.getElementById('descripcion')?.focus();
  };

  const handleCancelEdit = () => setEditingId(null);

  return (
    <>
      <a className="skip-link" href="#catalogue">Saltar al libro</a>
      <Masthead />

      {error && <ErrorAlert message={error} onRetry={retry} />}

      {!loading && !error && (
        <SummaryStats
          total={total}
          gastoMasAlto={gastoMasAlto}
          count={gastosFiltrados.length}
          filtered={filtered}
        />
      )}

      {!loading && !error && categorias.length > 0 && (
        <GastoForm
          categorias={categorias}
          editing={editing}
          onSubmit={handleSubmit}
          onCancel={handleCancelEdit}
        />
      )}

      <main id="catalogue">
        {!loading && !error && categorias.length > 0 && (
          <>
            <CategoryFilter
              categorias={categorias}
              active={filterCategoria}
              onChange={setFilterCategoria}
              counts={counts}
            />
            <div className="toolbar">
              <SortControl value={sortBy} onChange={setSortBy} />
            </div>
          </>
        )}

        {loading ? (
          <LoadingSkeleton />
        ) : (
          <GastoList
            gastos={gastosFiltrados}
            onEdit={handleEdit}
            onDelete={removeGasto}
            editingId={editingId}
          />
        )}
      </main>

      <Colophon />
    </>
  );
}