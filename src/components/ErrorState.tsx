type ErrorStateProps = {
  message: string
  onRetry: () => void
}

export default function ErrorState({
  message,
  onRetry}: ErrorStateProps) {
  return (
    <div className="error-state">
      <p>{message}</p>
      <button onClick={onRetry}>
        Försök igen
      </button>
    </div>
  )
}