import type { ReactNode } from "react"

export default function Button({
  children,
  onClick,
  kind = "dark",
  type = "button",
  className = "",
  disabled = false,
}: {
  children: ReactNode
  onClick?: () => void
  kind?: "dark" | "light" | "outline" | "gold"
  type?: "button" | "submit"
  className?: string
  disabled?: boolean
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`button button--${kind} ${className}`}
    >
      {children}
    </button>
  )
}
