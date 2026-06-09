# Registro de Gastos · TP React UTN

Aplicación de registro de gastos personales — práctica de **React + axios + json-server** para la materia *Desarrollo de Aplicaciones Web Full Stack* de la **UTN Trenque Lauquen**.

---

## Stack

- **React 19** + **Vite 8** (hooks: `useState`, `useEffect`, `useMemo`, `useCallback`)
- **axios** para todas las operaciones HTTP
- **json-server** como backend REST (`db.json`)
- **CSS puro** con tokens de diseño (sin frameworks), paleta y tipografía de Hallmark

---

## Estructura

```
gasto-tracker/
├── db.json                   # datos (gastos + categorias) según consigna
├── index.html                # data-theme="riso", Google Fonts
├── package.json              # scripts: dev, build, server
└── src/
    ├── App.jsx               # orquesta estado y compone componentes
    ├── main.jsx              # entry point, importa los 3 CSS
    ├── services/
    │   └── gastos.js         # capa de comunicación HTTP (axios)
    ├── hooks/
    │   ├── useGastos.js      # fetch + CRUD + loading + error
    │   └── useDebounce.js    # debounce del filtro
    ├── components/
    │   ├── Masthead.jsx       # .masthead con efecto riso-mis
    │   ├── SummaryStats.jsx   # .band--invert con total + gasto más alto
    │   ├── CategoryFilter.jsx # .chip × N categorías + "Todas"
    │   ├── SortControl.jsx    # <select> estilo .sort
    │   ├── GastoForm.jsx      # .signup pattern, alta y edición
    │   ├── GastoList.jsx      # .grid wrapper con empty state
    │   ├── GastoCard.jsx      # .card con .print--<categoria> único
    │   ├── LoadingSkeleton.jsx# 6 placeholders con shimmer
    │   ├── ErrorAlert.jsx     # banner rosa fluo con retry
    │   └── Colophon.jsx       # .colophon footer
    └── styles/
        ├── tokens.css         # paleta, type, space (Riso-01)
        ├── riso.css           # componentes Riso (scoped a data-theme="riso")
        └── app.css            # overrides mínimos
```

---

## Cómo correr

Necesitás **dos terminales**:

```bash
# Terminal 1 · backend
npm install
npm run server
# → json-server en http://localhost:3001
#   GET    /gastos
#   GET    /categorias
#   POST   /gastos
#   PUT    /gastos/:id
#   DELETE /gastos/:id

# Terminal 2 · frontend
npm run dev
# → Vite en http://localhost:5173
```

Alternativa: `npm run build` para producción.

---

## Cobertura de la consigna

### Requeridos

| Requerimiento | Dónde |
|---------------|-------|
| GET gastos al montar | `useGastos.js` → `useEffect` con `Promise.all` |
| GET categorías al montar | mismo, y usadas en `<select>` y chips |
| Form con 4 campos | `GastoForm.jsx` (descripcion, monto, categoria, fecha) |
| Eliminar (DELETE) | `GastoCard` → `removeGasto` → `services/gastos.deleteGasto` |
| Total gastado | `SummaryStats` (calculado en render, `useMemo`) |
| Gasto más alto | `SummaryStats` (mismo) |
| Filtrar por categoría | `CategoryFilter` (chips) + `gastosFiltrados` (`useMemo`) |
| React hooks | todos los componentes |
| Axios para HTTP | `services/gastos.js` |
| Estado inmutable | `[...prev]`, `prev.filter`, `prev.map` siempre |
| `services/gastos.js` | sí, separado |
| Código ordenado | 1 hook + 10 componentes pequeños, sin archivos >130 líneas |

### Opcionales (todos implementados)

---


Práctica académica: UTN FR Trenque Lauquen, *Desarrollo de Aplicaciones Web Full Stack*.
