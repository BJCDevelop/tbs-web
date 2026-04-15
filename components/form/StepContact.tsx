'use client';

import { UseFormRegister, FieldErrors } from 'react-hook-form';
import type { ContactFormData } from '@/lib/schemas';

interface StepContactProps {
  register: UseFormRegister<ContactFormData>;
  errors: FieldErrors<ContactFormData>;
}

function Field({
  label,
  name,
  type = 'text',
  required,
  register,
  error,
  placeholder,
}: {
  label: string;
  name: keyof ContactFormData;
  type?: string;
  required?: boolean;
  register: UseFormRegister<ContactFormData>;
  error?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-caption uppercase tracking-widest text-tbs-navy font-700">
        {label}{required && <span className="text-tbs-navy ml-1" aria-hidden="true">*</span>}
      </label>
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        {...register(name)}
        className="bg-transparent border-0 border-b-2 border-tbs-navy pb-2 text-tbs-navy font-display font-500 text-body-lg placeholder:text-tbs-navy/40 focus:outline-none focus:border-tbs-navy transition-colors"
      />
      {error && (
        <p className="text-red-600 text-caption mt-1" role="alert">{error}</p>
      )}
    </div>
  );
}

export function StepContact({ register, errors }: StepContactProps) {
  return (
    <div className="flex flex-col gap-8">
      <h3 className="font-display font-800 text-display-md text-tbs-navy">
        ¿Con quién hablamos?
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <Field label="Nombre" name="name" required register={register} error={errors.name?.message} placeholder="Tu nombre" />
        <Field label="Rol" name="role" required register={register} error={errors.role?.message} placeholder="CEO / Founder / HR Lead..." />
        <Field label="Empresa" name="company" required register={register} error={errors.company?.message} placeholder="Nombre de tu empresa" />
        <Field label="Email" name="email" type="email" required register={register} error={errors.email?.message} placeholder="tu@empresa.com" />
      </div>
      <Field label="Teléfono (opcional)" name="phone" type="tel" register={register} error={errors.phone?.message} placeholder="+58 412 0000000" />
    </div>
  );
}
