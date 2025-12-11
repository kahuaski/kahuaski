import React, { useState, useRef, useEffect } from "react";
import { paises, type CountryOption } from "../../../utils/countryFlags";

interface SelectCountryProps {
  label?: string;
  labelColor?: string;
  value?: string;
  onChange?: (country: CountryOption) => void;
  placeholder?: string;
  showDialCode?: boolean;
  variant?: "default" | "compact"; // compact para usar dentro de inputs
  required?: boolean;
  error?: string;
}

export function SelectCountry({
  label,
  labelColor = "text-gray-900",
  value,
  onChange,
  placeholder = "Seleccione un país",
  showDialCode = true,
  variant = "default",
  required = false,
  error,
}: SelectCountryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryOption | null>(
    paises.find((p) => p.code === value) || null,
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Cerrar dropdown al hacer click fuera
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

  const handleSelect = (country: CountryOption) => {
    setSelectedCountry(country);
    setIsOpen(false);
    onChange?.(country);
  };

  // Estilos según variante
  const isCompact = variant === "compact";

  const buttonStyles = isCompact
    ? "flex items-center gap-2 border-r border-gray-200 px-3 py-2.5 transition-colors hover:bg-gray-50 rounded-l-lg"
    : `flex w-full items-center justify-between rounded-lg border bg-white px-4 py-2.5 text-left text-black transition-all duration-200 focus:outline-none ${
        error
          ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
          : "border-gray1-disabled hover:bg-gray1 hover:border-black hover:shadow-md focus:border-black focus:shadow-lg focus:ring-2 focus:ring-black/10"
      }`;

  return (
    <div className={isCompact ? "" : "w-full"} ref={dropdownRef}>
      {label && !isCompact && (
        <label className={`mb-2 block text-sm font-medium ${labelColor}`}>
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        {/* Botón del Select */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={buttonStyles}
        >
          <div className="flex items-center gap-2">
            {selectedCountry ? (
              <>
                <span
                  className="h-5 w-7 overflow-hidden rounded shadow-sm"
                  dangerouslySetInnerHTML={{ __html: selectedCountry.flag }}
                />
                {isCompact ? (
                  <span className="text-sm font-medium text-gray-700">
                    {selectedCountry.dialCode}
                  </span>
                ) : (
                  <span className="text-black">
                    {selectedCountry.name}
                    {showDialCode && (
                      <span className="ml-2 text-gray-500">
                        ({selectedCountry.dialCode})
                      </span>
                    )}
                  </span>
                )}
              </>
            ) : (
              <span className="text-gray-500">{placeholder}</span>
            )}
          </div>
          <svg
            className={`h-3 w-3 text-gray-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""} ${!isCompact ? "ml-2 h-4 w-4" : ""}`}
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

        {/* Dropdown List */}
        {isOpen && (
          <ul
            className={`border-gray1-disabled absolute z-20 mt-1 max-h-60 overflow-auto rounded-2xl! border bg-white py-1 shadow-lg ${isCompact ? "min-w-64" : "w-full"}`}
          >
            {paises.map((country) => {
              const isSelected = selectedCountry?.code === country.code;
              return (
                <li
                  key={country.code}
                  onClick={() => handleSelect(country)}
                  className={`flex cursor-pointer items-center gap-3 px-4 py-2 transition-colors duration-150 ${isSelected ? "bg-gray1 font-medium text-black" : ""} ${!isSelected ? "hover:bg-gray1 text-black" : ""} `}
                >
                  <span
                    className="h-5 w-7 overflow-hidden rounded shadow-sm"
                    dangerouslySetInnerHTML={{ __html: country.flag }}
                  />
                  <span className="flex-1">{country.name}</span>
                  <span className="text-sm text-gray-500">
                    {country.dialCode}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {error && !isCompact && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
