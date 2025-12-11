import React, { useState } from "react";
import { paises, type CountryOption } from "../../../utils/countryFlags";
import { SelectCountry } from "../../molecules/selects/SelectCountry";
import { InputText } from "../../atoms/inputs/inputsText";

interface InputPhoneProps {
  label?: string;
  labelColor?: string;
  value?: string;
  countryCode?: string;
  onChange?: (phone: string, country: CountryOption) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
}

export function InputPhone({
  label,
  labelColor = "text-gray-900",
  value = "",
  countryCode = "EC",
  onChange,
  placeholder = "Número de teléfono",
  required = false,
  error,
}: InputPhoneProps) {
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(
    paises.find((p) => p.code === countryCode) || paises[0],
  );
  const [phone, setPhone] = useState(value);

  const handleCountryChange = (country: CountryOption) => {
    setSelectedCountry(country);
    onChange?.(phone, country);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPhone = e.target.value;
    setPhone(newPhone);
    onChange?.(newPhone, selectedCountry);
  };

  return (
    <div className="w-full">
      {label && (
        <label className={`mb-2 block text-sm font-medium ${labelColor}`}>
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}
      <div
        className={`border-gray1-disabled! flex w-full items-center rounded-xl! border bg-white transition-all duration-200 focus-within:shadow-lg focus-within:ring-0 ${
          error
            ? "border-red-500 focus-within:border-red-500 focus-within:ring-red-500/20"
            : "border-gray1-disabled focus-within:border-black focus-within:ring-black/10 hover:border-black hover:shadow-md"
        }`}
      >
        <SelectCountry
          value={selectedCountry.code}
          onChange={handleCountryChange}
          variant="compact"
          showDialCode={true}
        />
        <div className="flex-1">
          <InputText
            type="number"
            value={phone}
            onChange={handlePhoneChange}
            placeholder={placeholder}
            variant="borderless"
          />
        </div>
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
