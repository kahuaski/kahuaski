import { Button } from "flowbite-react";
export interface SuccessButtonProps {
  name?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}
export default function SuccessButton({ name, onClick, type = "button" }: SuccessButtonProps) {
  return (
    <Button
      type={type}
      onClick={onClick}
      className="border-primary! bg-secondary! hover:bg-secondary/90! rounded-xl! border-2! font-(--font-bold)!"
    >
      {name}
    </Button>
  );
}
