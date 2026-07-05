import type { Toast as ToastModel } from "../types/Toast"

type ToastProps = {
  toast: ToastModel | null
}

export default function Toast({
  toast
}: ToastProps) {
  if (!toast) return null

  return (
    <div className={`toast ${toast.type}`}>
      {toast.message}
    </div>
  )
}