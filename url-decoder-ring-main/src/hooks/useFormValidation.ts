import { useState, useCallback } from 'react';
import { sanitizeTextInput } from '@/utils/input-sanitization';

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => string | null;
}

export interface ValidationErrors {
  [key: string]: string;
}

export const useFormValidation = () => {
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = useCallback((
    fieldName: string, 
    value: any, 
    rules: ValidationRule
  ): string | null => {
    if (rules.required && (!value || (typeof value === 'string' && !value.trim()))) {
      return 'Este campo es obligatorio';
    }

    if (!value || (typeof value === 'string' && !value.trim())) {
      return null;
    }

    if (typeof value === 'string') {
      // Sanitize input before validation
      const sanitizedValue = sanitizeTextInput(value);
      
      // Check if sanitization changed the input (potential security issue)
      if (sanitizedValue !== value.trim()) {
        return 'Entrada contiene caracteres no permitidos';
      }

      if (rules.minLength && sanitizedValue.length < rules.minLength) {
        return `Debe tener al menos ${rules.minLength} caracteres`;
      }

      if (rules.maxLength && sanitizedValue.length > rules.maxLength) {
        return `No puede exceder ${rules.maxLength} caracteres`;
      }

      if (rules.pattern && !rules.pattern.test(sanitizedValue)) {
        return 'Formato inválido';
      }
    }

    if (rules.custom) {
      return rules.custom(value);
    }

    return null;
  }, []);

  const validate = useCallback((
    formData: Record<string, any>,
    validationRules: Record<string, ValidationRule>
  ): boolean => {
    const newErrors: ValidationErrors = {};

    Object.entries(validationRules).forEach(([fieldName, rules]) => {
      const error = validateField(fieldName, formData[fieldName], rules);
      if (error) {
        newErrors[fieldName] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [validateField]);

  const validateSingleField = useCallback((
    fieldName: string,
    value: any,
    rules: ValidationRule
  ) => {
    const error = validateField(fieldName, value, rules);
    setErrors(prev => ({
      ...prev,
      [fieldName]: error || ''
    }));
    return !error;
  }, [validateField]);

  const markFieldTouched = useCallback((fieldName: string) => {
    setTouched(prev => ({
      ...prev,
      [fieldName]: true
    }));
  }, []);

  const clearErrors = useCallback(() => {
    setErrors({});
    setTouched({});
  }, []);

  const clearFieldError = useCallback((fieldName: string) => {
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[fieldName];
      return newErrors;
    });
  }, []);

  return {
    errors,
    touched,
    validate,
    validateSingleField,
    markFieldTouched,
    clearErrors,
    clearFieldError,
    hasErrors: Object.keys(errors).length > 0,
    getFieldError: (fieldName: string) => touched[fieldName] ? errors[fieldName] : undefined
  };
};