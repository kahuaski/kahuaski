import React from "react";

export type AlertVariant = "info" | "success" | "warning" | "error";

export interface AlertProps {
  message?: string;
  variant?: AlertVariant;
  dismissible?: boolean;
  onClose?: () => void;
}

const variantClasses: Record<AlertVariant, string> = {
  info: "bg-blue-50 border-blue-400 text-blue-800",
  success: "bg-green-50 border-green-400 text-green-800",
  warning: "bg-yellow-50 border-yellow-400 text-yellow-800",
  error: "bg-red-50 border-red-400 text-red-800",
};

export function Alert({
  message = "Mensaje de alerta",
  variant = "info",
  dismissible = true,
  onClose,
}: AlertProps) {
  const classes = variantClasses[variant] || variantClasses.info;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex w-full items-center gap-3 rounded-md border-l-4 px-4 py-3 ${classes}`}
    >
      <span className="text-sm font-semibold">{message}</span>
      {dismissible && (
        <button
          aria-label="Cerrar alerta"
          onClick={() => onClose?.()}
          className="ml-auto cursor-pointer border-0 bg-transparent text-xl leading-none text-current"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default Alert;
