export interface SelectOption {
  id: string | number;
  name: string;
}

//? Tipos de documento
export const tiposDocumento: SelectOption[] = [
  { id: "cedula", name: "CEDULA" },
  { id: "pasaporte", name: "PASAPORTE" },
  { id: "ruc", name: "RUC" },
  { id: "carnet de refugiado", name: "CARNET DE REFUGIADO" },
];
//? Estado civil
export const estadoCivil: SelectOption[] = [
  { id: "soltero", name: "SOLTERO/A" },
  { id: "casado", name: "CASADO/A" },
  { id: "divorciado", name: "DIVORCIADO/A" },
  { id: "viudo", name: "VIUDO/A" },
  { id: "union_libre", name: "UNIÓN LIBRE" },
];

//? Niveles de educación
export const nivelesEducacion: SelectOption[] = [
  { id: "primaria", name: "PRIMARIA" },
  { id: "secundaria", name: "SECUNDARIA" },
  { id: "tecnico", name: "TECNICO/TECNOLOGO" },
  { id: "universitario", name: "UNIVERSITARIO" },
  { id: "postgrado", name: "POSTGRADO" },
];

//? Tipo de vivienda
export const tiposVivienda: SelectOption[] = [
  { id: "propia", name: "PROPIA" },
  { id: "arrendada", name: "ARRNDADA" },
  { id: "familiar", name: "FAMILIAR" },
  { id: "hipotecada", name: "HIPOTECADA" },
];
