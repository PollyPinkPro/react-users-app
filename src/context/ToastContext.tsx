import {
  createContext,
  useContext,
  useRef,
  useState
} from "react"

import type {
  Toast,
  ToastType
} from "../types/Toast"

type ToastContextType = {
  toast: Toast | null
  showToast: (
    message: string,
    type?: ToastType
  ) => void
}

const ToastContext =
  createContext<ToastContextType | null>(null)

 export function ToastProvider({
   children
   }: {
   children: React.ReactNode
   }) {
    const [toast, setToast] =
    useState<Toast | null>(null)

    const timeoutRef = useRef<number | null>(null)

    function showToast(
      message: string,
      type: ToastType = "info"
      ) {
     setToast({ message, type })

     if (timeoutRef.current) {
     clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = window.setTimeout(() => {
    setToast(null)
    }, 2000)
  }
  

  return (
    <ToastContext.Provider
      value={{ toast, showToast }}
    >
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)

  if (!context) {
    throw new Error(
      "useToast must be used inside ToastProvider"
    )
  }

  return context
}