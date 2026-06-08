import { useEffect, useState, useRef } from 'react';

const EMPTY = { descripcion: '', monto: '', categoria: '', fecha: '' };

const validate = (form) => {
  if (!form.descripcion.trim()) return 'Falta la descripción.';
  if (form.monto === '' || isNaN(Number(form.monto))) return 'Monto inválido.';
  if (Number(form.monto) <= 0) return 'El monto debe ser mayor a 0.';
  if (!form.categoria) return 'Elegí una categoría.';
  if (!form.fecha) return 'Elegí una fecha.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(form.fecha)) return 'Fecha con formato incorrecto.';
  return null;
};

export default function GastoForm({ categorias, editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [isEscaping, setIsEscaping] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [escapeCount, setEscapeCount] = useState(0);
  const [buttonOffset, setButtonOffset] = useState({ x: 0, y: 0 });
  const escapeTimeoutRef = useRef(null);

  useEffect(() => {
    if (editing) {
      setForm({
        descripcion: editing.descripcion,
        monto: String(editing.monto),
        categoria: editing.categoria,
        fecha: editing.fecha,
      });
    } else {
      setForm({ ...EMPTY, categoria: categorias[0]?.nombre || '' });
    }
    setError(null);

    // Reset escape game states when editing changes
    setIsEscaping(false);
    setHasPlayed(false);
    setEscapeCount(0);
    setButtonOffset({ x: 0, y: 0 });
    if (escapeTimeoutRef.current) {
      clearTimeout(escapeTimeoutRef.current);
    }
  }, [editing, categorias]);

  useEffect(() => {
    return () => {
      if (escapeTimeoutRef.current) {
        clearTimeout(escapeTimeoutRef.current);
      }
    };
  }, []);

  const handleButtonHover = () => {
    if (submitting) return;
    if (hasPlayed) return;

    // Limit to exactly 3 jumps
    if (escapeCount >= 3) {
      setIsEscaping(false);
      setHasPlayed(true);
      setButtonOffset({ x: 0, y: 0 });
      return;
    }

    setEscapeCount((prev) => prev + 1);

    if (!isEscaping) {
      setIsEscaping(true);
      escapeTimeoutRef.current = setTimeout(() => {
        setIsEscaping(false);
        setHasPlayed(true);
        setButtonOffset({ x: 0, y: 0 });
      }, 3000); // 3 seconds total game time
    }

    const dirs = [-1, 1];
    const dirX = dirs[Math.floor(Math.random() * 2)];
    const dirY = dirs[Math.floor(Math.random() * 2)];
    const x = dirX * (75 + Math.random() * 145);
    const y = dirY * (45 + Math.random() * 55);
    setButtonOffset({ x, y });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const msg = validate(form);
    if (msg) { setError(msg); return; }
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        descripcion: form.descripcion.trim(),
        monto: Number(form.monto),
        categoria: form.categoria,
        fecha: form.fecha,
      });
      if (!editing) setForm({ ...EMPTY, categoria: categorias[0]?.nombre || '' });
      setIsEscaping(false);
      setHasPlayed(false);
      setEscapeCount(0);
      setButtonOffset({ x: 0, y: 0 });
    } catch (err) {
      setError(err?.message || 'No se pudo guardar.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="form-section" aria-labelledby="form-title">
      <form className="gasto-form" onSubmit={handleSubmit} noValidate>
        <img
          src="/duck-walking.gif"
          alt="Pato caminando"
          className="duck-walker"
        />
        <h2 className="gasto-form__title" id="form-title">
          {editing ? 'Editar gasto' : 'Agregar gasto'}
        </h2>
        <div className="gasto-form__grid">
          <div className="field">
            <label className="field__label" htmlFor="descripcion">Descripción</label>
            <input
              className="field__input"
              id="descripcion"
              name="descripcion"
              type="text"
              value={form.descripcion}
              onChange={handleChange}
              placeholder="Almuerzo, Juego Steam…"
              autoComplete="off"
              required
            />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="monto">Monto</label>
            <input
              className="field__input"
              id="monto"
              name="monto"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={form.monto}
              onChange={handleChange}
              placeholder="1500"
              required
            />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="categoria">Categoría</label>
            <select
              className="field__select"
              id="categoria"
              name="categoria"
              value={form.categoria}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Elegí…</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.nombre}>
                  {c.nombre.charAt(0).toUpperCase() + c.nombre.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label className="field__label" htmlFor="fecha">Fecha</label>
            <input
              className="field__input"
              id="fecha"
              name="fecha"
              type="date"
              value={form.fecha}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <p className="gasto-form__error" role="alert">{error || ''}</p>
        <div className="gasto-form__actions">
          <button
            type="submit"
            className="btn btn--solid"
            disabled={submitting}
            onMouseEnter={handleButtonHover}
            style={{
              transform: `translate(${buttonOffset.x}px, ${buttonOffset.y}px)`,
              transition: isEscaping ? 'transform 0.12s cubic-bezier(0.34, 1.56, 0.64, 1)' : 'transform 0.3s ease',
              position: 'relative',
              zIndex: 1000,
            }}
          >
            {submitting ? 'Guardando…' : editing ? 'Guardar cambios' : 'Agregar gasto'}
          </button>
          {editing && (
            <button type="button" className="btn btn--text" onClick={onCancel}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  );
}