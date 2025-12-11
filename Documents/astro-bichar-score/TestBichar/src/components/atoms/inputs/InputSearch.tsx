import React, { useState } from "react";
import { HiSearch } from "react-icons/hi";
import { TextInput } from "flowbite-react";
import { InputText } from "./inputsText";

export interface InputSearchProps {
  id?: string;
  label?: string;
  labelColor?: string;
  helperText?: string;
  placeholder?: string;
  value?: string;
  error?: string;
  required?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch?: (value: string) => void;
  onShow?: (show: boolean) => void;
  visible?: boolean;
}

export function InputSearch({
  id,
  label,
  labelColor = "text-gray-700",
  helperText,
  placeholder = "Buscar...",
  value = "",
  error,
  required = false,
  onChange,
  onSearch,
  onShow,
  visible,
}: InputSearchProps) {
  const [touched, setTouched] = useState(false);
  const [showing, setShowing] = useState(false);
  const isShowing = showing;

  // `visible` controls whether the whole component is rendered; default: true
  const shouldRender = visible ?? true;
  if (!shouldRender) return null;

  const showError =
    Boolean(error) || (required && touched && (!value || value.trim() === ""));

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      setShowing(true);
      onShow?.(true);
      onSearch?.(value);
    }
  };

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className={`mb-2 block text-sm font-medium ${showError ? "text-black" : labelColor}`}
        >
          {label}
          {required && <span className="ml-1 text-red-600">*</span>}
        </label>
      )}

      <div className="relative">
        <button
          type="button"
          onClick={() => {
            const next = !showing;
            setShowing(next);
            onShow?.(next);
            if (next) onSearch?.(value);
          }}
          aria-pressed={isShowing}
          className="absolute top-1/2 right-0 z-20 -translate-y-1/2 cursor-pointer rounded-xl bg-blue-600 p-3.5 text-white transition-transform duration-200 ease-linear hover:translate-x-px hover:bg-blue-700 focus:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <HiSearch className="h-4 w-4" />
        </button>
        <InputText
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
      </div>

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {helperText && !error && (
        <p className="mt-2 text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
}

export default InputSearch;
