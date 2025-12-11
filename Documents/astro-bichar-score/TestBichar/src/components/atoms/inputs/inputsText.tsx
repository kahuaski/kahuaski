import React, { useState } from "react";
import { TextInput } from "flowbite-react";
import type { IconType } from "react-icons";
import useValidation from "../../../hooks/validations";

export interface InputTextProps {
  id?: string;
  type?: "text" | "number" | "email" | "tel" | "password" | "url";
  placeholder?: string;
  label?: string;
  helperText?: string;
  labelColor?: string;
  error?: string;
  required?: boolean;
  value?: string;
  icon?: IconType;
  iconColor?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  variant?: "default" | "borderless"; // borderless para usar dentro de otros componentes
}

export function InputText({
  id,
  type = "text",
  placeholder,
  label,
  helperText,
  error,
  value,
  icon: Icon,
  labelColor = "text-gray-700",
  iconColor = "text-gray-500",
  onChange,
  variant = "default",
  required = false,
}: InputTextProps) {
  const [touched, setTouched] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (type === "number") {
      const allowedKeys = [
        "Backspace",
        "Delete",
        "Tab",
        "Escape",
        "Enter",
        ".",
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Home",
        "End",
      ];
      if (
        allowedKeys.includes(e.key) ||
        (e.ctrlKey && ["a", "c", "v", "x"].includes(e.key.toLowerCase()))
      ) {
        return;
      }
      if (!/^\d$/.test(e.key)) {
        e.preventDefault();
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    if (type === "number") {
      const pastedData = e.clipboardData.getData("text");
      if (!/^\d*\.?\d*$/.test(pastedData)) {
        e.preventDefault();
      }
    }
  };

  const handleBlur = () => {
    setTouched(true);
  };

  const showError =
    Boolean(error) || (required && touched && (!value || value.trim() === ""));

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className={`mb-2 block text-sm font-medium text-black!`}
        >
          {label}
          {required && (
            <span className="ml-1 text-red-600" aria-hidden>
              *
            </span>
          )}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-3 ${iconColor}`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
        <TextInput
          id={id}
          type={type === "number" ? "text" : type}
          inputMode={type === "number" ? "numeric" : undefined}
          pattern={type === "number" ? "[0-9]*" : undefined}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          theme={{
            field: {
              input: {
                base: `block w-full rounded-xl! transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${Icon ? "pl-10!" : ""} ${variant === "borderless" ? "border-0 bg-transparent shadow-none focus:ring-0" : "rounded-3xl border"} `,
                colors: {
                  custom:
                    variant === "borderless"
                      ? "border-0! bg-transparent! text-black! shadow-none! focus:border-0! focus:ring-0!"
                      : showError
                        ? "border-red-500! bg-white text-black! focus:border-red-600!"
                        : "border-gray2-disabled! focus:border-gray1! focus:ring-gray1/10! bg-white text-black! hover:border-black! hover:shadow-md! focus:shadow-sm! focus:ring-[0.5px]!",
                },
              },
            },
          }}
          color="custom"
        />
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600 dark:text-red-500">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          {helperText}
        </p>
      )}
    </div>
  );
}
