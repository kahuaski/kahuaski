import React, { useState, useRef, useEffect } from "react";

export interface SelectOption {
  id: string | number;
  name: string;
}

export interface CustomSelectProps {
  id?: string;
  label?: string;
  labelColor?: string;
  helperText?: string;
  options: SelectOption[];
  disabledOptions?: (string | number)[];
  value?: string | number;
  onChange?: (value: string | number) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
}

export function CustomSelect({
  id,
  label,
  labelColor = "text-gray-900",
  helperText,
  options,
  disabledOptions = [],
  value,
  onChange,
  placeholder = "Seleccione una opción",
  required = false,
  error,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<SelectOption | null>(
    options.find((opt) => opt.id === value) || null,
  );
  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option: SelectOption) => {
    if (disabledOptions.includes(option.id)) return;
    setSelectedOption(option);
    setIsOpen(false);
    onChange?.(option.id);
  };

  return (
    <div className="w-full" ref={dropdownRef}>
      {label && (
        <label
          htmlFor={id}
          className={`mb-2 block text-sm font-medium ${labelColor}`}
        >
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          id={id}
          onClick={() => setIsOpen(!isOpen)}
          className={`disabled flex w-full items-center justify-between rounded-xl! border bg-white px-4 py-2 text-left text-black opacity-50 transition-all duration-200 focus:outline-none ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
              : "border-gray1-disabled hover:bg-gray1 hover:border-black hover:shadow-md focus:border-black focus:shadow-lg focus:ring-2 focus:ring-black/10"
          }`}
        >
          <span className={selectedOption ? "text-black" : "text-gray-500"}>
            {selectedOption ? selectedOption.name : placeholder}
          </span>
          <svg
            className={`text-gray1-disabled! h-4 w-4 font-extrabold transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        {isOpen && (
          <ul className="border-gray1-disabled absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-lg border bg-white py-1 shadow-lg">
            {options.map((option) => {
              const isDisabled = disabledOptions.includes(option.id);
              const isSelected = selectedOption?.id === option.id;
              return (
                <li
                  key={option.id}
                  onClick={() => handleSelect(option)}
                  className={`cursor-pointer px-4 py-2 transition-colors duration-150 ${isDisabled ? "cursor-not-allowed text-gray-400" : ""} ${isSelected ? "bg-gray-500 font-medium text-black" : ""} ${!isDisabled && !isSelected ? "hover:bg-gray2-disabled text-black" : ""} `}
                >
                  {option.name}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
      {helperText && !error && (
        <p className="mt-2 text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
}
