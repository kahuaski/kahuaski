import { Button } from "flowbite-react";
export interface TextButtonProps {
  name?: string;
  bgColor?: string;
  textColor?: string;
  hoverTextColor?: string;
  fontWeight?: string;
  onClick?: () => void;
  disabled?: boolean;
}
export function TextButton({
  name,
  bgColor = "bg-transparent",
  textColor = "text-black",
  hoverTextColor = "hover:text-black",
  fontWeight = "font-normal",
  onClick,
  disabled = false,
}: TextButtonProps) {
  return (
    <Button
      className={`${bgColor} ${textColor} ${fontWeight} ${hoverTextColor} cursor-pointer rounded-xl border-0 transition-all duration-400 hover:translate-y-0.5 hover:opacity-80 hover:shadow-lg focus:ring-0 focus:outline-none active:scale-95 active:shadow-inner`}
      onClick={onClick}
      disabled={disabled}
    >
      {name}
    </Button>
  );
}
