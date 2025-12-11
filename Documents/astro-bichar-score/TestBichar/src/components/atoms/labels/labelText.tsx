import { Label } from "flowbite-react";
interface LabelTextProps {
  htmlFor?: string;
  text: string;
}
export function LabelText({ htmlFor, text }: LabelTextProps) {
  return (
    <Label
      htmlFor={htmlFor}
      className="mb-2 block text-3xl text-sm font-medium dark:text-black!"
    >
      {text}
    </Label>
  );
}
