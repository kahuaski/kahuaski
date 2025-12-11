import React, { useState, useMemo, useEffect } from "react";
import { CustomSelect } from "../../molecules/selects/CustomSelect";
import { InputText } from "../../atoms/inputs/inputsText";
import { InputSearch } from "../../atoms/inputs/InputSearch";
import { TextButton } from "../../atoms/buttons/buttonText";
import { HiIdentification } from "react-icons/hi";
import {
  tiposDocumento,
  estadoCivil,
  type SelectOption,
} from "../../../utils/dataList";
import { validateCedula } from "../../../utils/validations";
import useValidation from "../../../hooks/validations";
import type { ValidationSchema } from "../../../hooks/validations";
import { InputPhone } from "../inputs/InputPhone";
import Alert from "../../molecules/Alert";

const tiposSolicitante: SelectOption[] = [
  { id: "T", name: "TITULAR" },
  { id: "C", name: "CONYUGE" },
  { id: "G", name: "GARANTE" },
];

export interface FormPrecalificacionData {
  tipoDocumento: string;
  numeroIdentificacion: string;
  estadoCivil: string;
  tipoSolicitante: string;
  numeroTelefono?: string;
}

interface FormPrecalificacionProps {
  onSubmit?: (data: FormPrecalificacionData, serverResponse?: any) => void;
}

export function FormPrecalificacion({ onSubmit }: FormPrecalificacionProps) {
  const initialValues: FormPrecalificacionData = {
    tipoDocumento: "",
    numeroIdentificacion: "",
    estadoCivil: "",
    tipoSolicitante: "",
    numeroTelefono: "",
  };
  const [dniTitular, setDniTitular] = useState("");
  const schema: ValidationSchema = {
    tipoDocumento: { required: true },
    numeroIdentificacion: [
      { required: "Número de identificación es requerido" },
      {
        validate: (v: any) => {
          if (!v) return true;
          const res = validateCedula(String(v));
          return res.isValid ? true : res.error;
        },
      },
    ],
    estadoCivil: { required: true },
    tipoSolicitante: { required: true },
    numeroTelefono: {
      required: "Número de teléfono es requerido",
      min: { value: 7, message: "Número de teléfono inválido" },
      max: { value: 7, message: "Número de teléfono inválido" },
    },
  };

  const { values, errors, setValue, validateAll } =
    useValidation<FormPrecalificacionData>(initialValues, schema);
  const findName = (list: SelectOption[], id?: string) =>
    list.find((t) => t.id === id)?.name ?? "";

  const typeDniLabel = useMemo(
    () => findName(tiposDocumento, values.tipoDocumento),
    [values.tipoDocumento],
  );

  const tipoSolLabel = useMemo(
    () => findName(tiposSolicitante, values.tipoSolicitante),
    [values.tipoSolicitante],
  );

  const statusMarriedLabel = useMemo(
    () => findName(estadoCivil, values.estadoCivil),
    [values.estadoCivil],
  );
  const [loading, setLoading] = useState(false);
  const [creditResult, setCreditResult] = useState<any>(null);
  const [alert, setAlert] = useState<{
    message: string;
    variant: "info" | "success" | "warning" | "error";
    visible: boolean;
    code?: any;
  }>({ message: "", variant: "info", visible: false });

  // Oculta la alerta automáticamente tras 3 segundos
  useEffect(() => {
    if (!alert.visible) return;
    const t = setTimeout(
      () => setAlert((s) => ({ ...s, visible: false })),
      3000,
    );
    return () => clearTimeout(t);
  }, [alert.visible]);

  const handleSubmit = async () => {
    if (!validateAll()) return;
    setLoading(true);
    try {
      const serverResponse = await fetchCredit();
      console.log("Formulario válido:", values);
      onSubmit?.(values, serverResponse);
    } finally {
      setLoading(false);
    }
  };

  //?Conexion a enpoints o logica adicional aqui
  const fetchCredit = async () => {
    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzY1NDk2NDQwLCJpYXQiOjE3NjU0NjA0NDAsImp0aSI6IjNlZTUyYWQ0MDk4MDQ3ZGZiNTg3YTk5NTdiMTI1MDQ2IiwidXNlcl9pZCI6MX0.GssEOgsZh5Jkf5Kz1GpeysPhPCyrqKHkc3YbPdJQW6U";
    const response = await fetch(
      "http://10.193.23.111:8001/clients/check-avalburo-data/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          dni: values.numeroIdentificacion,
          type_dni: typeDniLabel,
          status_married: statusMarriedLabel,
          type_request: tipoSolLabel,
          type_person: "NATURAL",
          source: "BICHAR_SCORE",
          create_request: true,
        }),
      },
    );
    if (!response.ok) {
      setAlert({
        message: "Error al conectar con el servidor.",
        variant: "error",
        visible: true,
      });
      return null;
    }
    const data = await response.json().catch(() => null);
    setCreditResult(data);
    const displayMsg = `${data?.message ?? "Datos obtenidos correctamente."} (code: ${
      data?.code ?? "N/A"
    })`;
    setAlert({ message: displayMsg, variant: "success", visible: true });
    return data;
  };
  const handlesearchdni = async (searchDni?: string) => {
    const dniToSearch = searchDni ?? values.numeroIdentificacion ?? "";
    // store the searched titular DNI for later reference
    setDniTitular(dniToSearch);
    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzY1NDk2NDQwLCJpYXQiOjE3NjU0NjA0NDAsImp0aSI6IjNlZTUyYWQ0MDk4MDQ3ZGZiNTg3YTk5NTdiMTI1MDQ2IiwidXNlcl9pZCI6MX0.GssEOgsZh5Jkf5Kz1GpeysPhPCyrqKHkc3YbPdJQW6U";
    const response = await fetch(
      `http://10.193.23.111:8001/credits/credit-cards-lite/?search=${dniToSearch}&request_stage=PRECAL`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    );
    if (!response.ok) {
      setAlert({
        message: "Error al conectar con el servidor.",
        variant: "error",
        visible: true,
      });
      return null;
    }
    const data = await response.json().catch(() => null);
    setCreditResult(data);
    const displayMsg = `${data?.message ?? "Datos obtenidos correctamente."} (code: ${
      data?.code ?? "N/A"
    })`;
    setAlert({ message: displayMsg, variant: "success", visible: true });
    return data;
  };

  return (
    <>
      {alert.visible && (
        <div className="fixed top-4 right-4 z-50 max-w-sm">
          <Alert
            message={alert.message}
            variant={alert.variant}
            onClose={() => setAlert((s) => ({ ...s, visible: false }))}
          />
        </div>
      )}

      <div className="flex w-full max-w-md flex-col gap-4">
        <CustomSelect
          label="Tipo de Identificación"
          labelColor="text-black"
          options={tiposDocumento}
          value={values.tipoDocumento}
          onChange={(v) => setValue("tipoDocumento", v)}
          placeholder="Seleccione tipo de identificación"
          required={true}
          error={errors.tipoDocumento ?? undefined}
        />

        <InputText
          label="Número de Identificación"
          labelColor="text-black!"
          icon={HiIdentification}
          iconColor="text-secondary"
          type="number"
          value={values.numeroIdentificacion}
          onChange={(e) => setValue("numeroIdentificacion", e.target.value)}
          placeholder="Ingrese número de identificación"
          error={errors.numeroIdentificacion ?? undefined}
          required={true}
        />

        <CustomSelect
          label="Estado Civil"
          labelColor="text-black"
          options={estadoCivil}
          value={values.estadoCivil}
          onChange={(v) => setValue("estadoCivil", v)}
          placeholder="Seleccione estado civil"
          required={true}
          error={errors.estadoCivil ?? undefined}
        />

        <CustomSelect
          label="Tipo de Deudor/Solicitante"
          labelColor="text-black"
          options={tiposSolicitante}
          value={values.tipoSolicitante}
          onChange={(v) => setValue("tipoSolicitante", v)}
          placeholder="Seleccione tipo de solicitante"
          required={true}
          error={errors.tipoSolicitante ?? undefined}
        />
        <InputSearch
          label="Consultar Número de Cedula de Titular"
          labelColor="text-black"
          value={values.numeroIdentificacion}
          onChange={(e) => setValue("numeroIdentificacion", e.target.value)}
          onSearch={(v) => handlesearchdni(v)}
          placeholder="Ingrese número de identificación"
          required={true}
          error={errors.numeroIdentificacion ?? undefined}
          visible={values.tipoSolicitante === "C"}
        />
        {values.tipoSolicitante === "C" && (
          <div className="mt-2 text-sm text-gray-700">
            <div>
              <strong>Nombre:</strong>{" "}
              {creditResult
                ? (creditResult?.results?.[0]?.client_data?.person_data
                    ?.full_name ?? "No encontrado")
                : "-"}
            </div>
            <div>
              <strong>CEDULA:</strong>{" "}
              {creditResult
                ? (creditResult?.results?.[0]?.client_data?.person_data?.dni ??
                  "No encontrado")
                : "-"}
            </div>
            <div>
              <strong># Consulta:</strong>{" "}
              {creditResult
                ? (creditResult?.results?.[0]?.inquiry_number ??
                  "No encontrado")
                : "-"}
            </div>
          </div>
        )}

        <InputPhone
          label="Número de Teléfono"
          labelColor="text-black"
          value={values.numeroTelefono}
          onChange={(phone) => setValue("numeroTelefono", phone)}
          placeholder="Ingrese número de teléfono"
          required={true}
          error={errors.numeroTelefono ?? undefined}
        />

        <TextButton
          name="GENERAR"
          onClick={handleSubmit}
          bgColor="bg-primary!"
          textColor="-white!"
          disabled={loading}
        />
      </div>
    </>
  );
}
