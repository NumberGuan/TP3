export default function Masthead() {
  const today = new Date().toLocaleDateString('es-AR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  return (
    <header className="masthead" role="banner">
      <p className="masthead__issue">UTN · Trenque Lauquen · TP React · {today}</p>
      <h1 className="masthead__name">
        <span className="riso-mis" data-text="Registro">Registro</span>{' '}
        de Gastos
      </h1>
      <hr className="masthead__rule" aria-hidden="true" />
    </header>
  );
}