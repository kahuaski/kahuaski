import { Select, Label } from "flowbite-react";
import React from "react";

export interface SelectOption {
  id: string | number;
  name: string;
}

export interface SelectListProps {
  id?: string;
  label?: string;
  labelColor?: string;
  helperText?: string;
  options: SelectOption[];
  disabledOptions?: (string | number)[];
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  placeholder?: string;
}

export function SelectList({
  id,
  label,
  labelColor = "text-gray-900",
  helperText,
  options,
  disabledOptions = [],
  value,
  onChange,
  placeholder = "Seleccione una opción",
}: SelectListProps) {
  return (
    <div className="w-full">
      {label && (
        <Label
          htmlFor={id}
          className={`mb-2 block text-sm font-medium ${labelColor}`}
        >
          {label}
        </Label>
      )}
      <Select
        id={id}
        value={value}
        onChange={onChange}
        theme={{
          field: {
            select: {
              base: "block w-full rounded-lg border transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50",
              colors: {
                custom:
                  "border-gray2-disabled! hover:bg-gray1! bg-white text-black! hover:border-black! hover:shadow-md! focus:border-black! focus:shadow-lg! focus:ring-2! focus:ring-black/10!",
              },
            },
          },
        }}
        color="custom"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option
            key={option.id}
            value={option.id}
            disabled={disabledOptions.includes(option.id)}
          >
            {option.name}
          </option>
        ))}
      </Select>
      {helperText && <p className="mt-2 text-sm text-gray-500">{helperText}</p>}
    </div>
  );
}
