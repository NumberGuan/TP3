export default function ErrorAlert({ message, onRetry }) {
  return (
    <div className="alert" role="alert">
      <p className="alert__msg">
        <strong>Error ·</strong> {message}
      </p>
      {onRetry && (
        <button type="button" className="btn btn--solid" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}