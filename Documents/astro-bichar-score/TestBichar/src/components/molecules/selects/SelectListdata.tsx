import { CustomSelect } from "./CustomSelect";
import type { SelectOption } from "../../../utils/dataList";

interface SelectListdataProps {
  label?: string;
  labelColor?: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string | number;
  onChange?: (value: string | number) => void;
}

export function SelectListdata({
  label = "Seleccione una opción",
  labelColor = "text-black",
  placeholder = "Seleccione...",
  options,
  value,
  onChange,
}: SelectListdataProps) {
  return (
    <CustomSelect
      label={label}
      labelColor={labelColor}
      options={options}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  );
}
