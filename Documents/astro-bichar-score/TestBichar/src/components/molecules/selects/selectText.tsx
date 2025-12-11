import { Select, Label, HelperText } from "flowbite-react";
import React from "react";

export function SelectText() {
  return (
    <div>
      <Label htmlFor="countries">Select your country</Label>
      <Select id="countries">
        <option value="">Select a country</option>
        <option value="us">United States</option>
        <option value="ca">Canada</option>
        <option value="fr" disabled>
          France
        </option>
        <option value="de">Germany</option>
      </Select>
      <HelperText>Please select your country of residence.</HelperText>
    </div>
  );
}
