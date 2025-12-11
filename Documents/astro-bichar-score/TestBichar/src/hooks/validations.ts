import { useCallback, useState } from "react";
import React from "react";

type ValidatorFn = (value: any, values?: Record<string, any>) => true | string;
type PatternRule = { value: RegExp; message?: string };

export type ValidationRule =
  | ValidatorFn
  | {
      required?: boolean | string;
      min?: { value: number; message?: string };
      max?: { value: number; message?: string };
      pattern?: RegExp | PatternRule;
      validate?: ValidatorFn;
      message?: string;
    };

export type ValidationSchema = Record<
  string,
  ValidationRule | ValidationRule[]
>;

export default function useValidation<
  T extends Record<string, any> = Record<string, any>,
>(initialValues: T = {} as T, schema: ValidationSchema = {}) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Record<string, string | null>>({});

  const runRule = useCallback(
    (
      rule: ValidationRule,
      value: any,
      all: Record<string, any>,
    ): string | true => {
      if (typeof rule === "function") {
        const res = rule(value, all);
        return res === true ? true : String(res);
      }

      if (rule.required) {
        const msg =
          typeof rule.required === "string"
            ? rule.required
            : rule.message || "Este campo es obligatorio";
        if (
          value === undefined ||
          value === null ||
          value === "" ||
          (Array.isArray(value) && value.length === 0)
        ) {
          return msg;
        }
      }

      if (rule.min && typeof value === "string") {
        if (value.length < rule.min.value)
          return (
            rule.min.message ||
            rule.message ||
            `Mínimo ${rule.min.value} caracteres`
          );
      }

      if (rule.max && typeof value === "string") {
        if (value.length > rule.max.value)
          return (
            rule.max.message ||
            rule.message ||
            `Máximo ${rule.max.value} caracteres`
          );
      }

      if (rule.pattern) {
        const pat =
          rule.pattern instanceof RegExp ? rule.pattern : rule.pattern.value;
        const msg =
          rule.pattern instanceof RegExp
            ? rule.message
            : rule.pattern.message || rule.message;
        if (value && !pat.test(String(value))) return msg || "Formato inválido";
      }

      if (rule.validate) {
        const res = rule.validate(value, all);
        return res === true ? true : String(res);
      }

      return true;
    },
    [],
  );

  const validateField = useCallback(
    (name: string, value?: any): boolean => {
      const val = value === undefined ? values[name] : value;
      const rules = schema[name];
      if (!rules) {
        setErrors((prev) => ({ ...prev, [name]: null }));
        return true;
      }

      const ruleList = Array.isArray(rules) ? rules : [rules];
      for (const r of ruleList) {
        const result = runRule(r, val, values);
        if (result !== true) {
          setErrors((prev) => ({ ...prev, [name]: result }));
          return false;
        }
      }

      setErrors((prev) => ({ ...prev, [name]: null }));
      return true;
    },
    [schema, values, runRule],
  );

  const validateAll = useCallback((): boolean => {
    let valid = true;
    const nextErrors: Record<string, string | null> = { ...errors };

    for (const key of Object.keys(schema)) {
      const val = values[key];
      const rules = schema[key];
      const ruleList = Array.isArray(rules) ? rules : [rules];
      for (const r of ruleList) {
        const result = runRule(r, val, values);
        if (result !== true) {
          nextErrors[key] = result;
          valid = false;
          break;
        } else {
          nextErrors[key] = null;
        }
      }
    }

    setErrors(nextErrors);
    return valid;
  }, [schema, values, runRule, errors]);

  const setValue = useCallback(
    (name: string, value: any, validate = true) => {
      setValues((prev) => ({ ...prev, [name]: value }));
      if (validate) {
        // run after state update (but using current merged object is simpler)
        const merged = { ...values, [name]: value };
        validateField(name, merged[name]);
      }
    },
    [validateField, values],
  );

  const handleChange = useCallback(
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      const target = e.target as
        | HTMLInputElement
        | HTMLTextAreaElement
        | HTMLSelectElement;
      const { name, type, value } = target;
      const checked = (target as HTMLInputElement).checked;
      const val = type === "checkbox" ? checked : value;
      setValues((prev) => ({ ...prev, [name]: val }));
      if (schema[name]) validateField(name, val);
    },
    [schema, validateField],
  );

  const reset = useCallback(
    (nextValues: T = initialValues) => {
      setValues(nextValues);
      setErrors({});
    },
    [initialValues],
  );

  return {
    values,
    errors,
    setValue,
    handleChange,
    validateField,
    validateAll,
    reset,
  };
}
