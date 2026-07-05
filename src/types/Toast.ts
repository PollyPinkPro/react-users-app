export type ToastType =
  | "success"
  | "error"
  | "info"

export interface Toast {
  message: string
  type: ToastType
}

export type ShowToast = (
  message: string,
  type?: ToastType
) => void