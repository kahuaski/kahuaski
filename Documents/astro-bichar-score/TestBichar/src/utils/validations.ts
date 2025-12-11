// Funciones de validación de formularios

export interface ValidationResult {
  isValid: boolean;
  error: string;
}

export function validateRequired(
  value: string,
  fieldName: string = "Campo",
): ValidationResult {
  if (!value || value.trim() === "") {
    return { isValid: false, error: `${fieldName} es requerido` };
  }
  return { isValid: true, error: "" };
}

export function validateMinLength(
  value: string,
  min: number,
  fieldName: string = "Campo",
): ValidationResult {
  if (value.length < min) {
    return {
      isValid: false,
      error: `${fieldName} debe tener al menos ${min} caracteres`,
    };
  }
  return { isValid: true, error: "" };
}

export function validateMaxLength(
  value: string,
  max: number,
  fieldName: string = "Campo",
): ValidationResult {
  if (value.length > max) {
    return {
      isValid: false,
      error: `${fieldName} no puede exceder ${max} caracteres`,
    };
  }
  return { isValid: true, error: "" };
}

export function validateEmail(value: string): ValidationResult {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) {
    return { isValid: false, error: "Email no válido" };
  }
  return { isValid: true, error: "" };
}

export function validateCedula(cedula: string): ValidationResult {
  if (!/^\d{10}$/.test(cedula)) {
    return { isValid: false, error: "La cédula debe tener 10 dígitos" };
  }

  const digits = cedula.split("").map(Number);
  const provinceCode = parseInt(cedula.substring(0, 2));
  const thirdDigit = digits[2];

  if (provinceCode < 1 || provinceCode > 24) {
    return { isValid: false, error: "Cédula inválida" };
  }
  if (thirdDigit < 0 || thirdDigit > 5) {
    return {
      isValid: false,
      error: "Cédula inválida",
    };
  }

  const coefficients = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  let sum = 0;

  for (let i = 0; i < 9; i++) {
    let result = digits[i] * coefficients[i];
    if (result > 9) result -= 9;
    sum += result;
  }

  const checkDigit = (10 - (sum % 10)) % 10;

  if (checkDigit !== digits[9]) {
    return { isValid: false, error: "Cédula inválida" };
  }

  return { isValid: true, error: "" };
}
export function validateAll(
  ...validations: ValidationResult[]
): ValidationResult {
  for (const validation of validations) {
    if (!validation.isValid) {
      return validation;
    }
  }
  return { isValid: true, error: "" };
}
