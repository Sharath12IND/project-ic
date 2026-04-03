'use client'

import { useId } from 'react'

interface FormFieldProps {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  error?: string
  type?: 'text' | 'email' | 'tel' | 'select' | 'textarea'
  placeholder?: string
  options?: { label: string; value: string }[]
  required?: boolean
}

export function FormField({
  label,
  name,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
  options,
  required = true,
}: FormFieldProps) {
  const id = useId()
  const fieldId = `${id}-${name}`

  const baseClasses =
    'w-full bg-white border text-black text-sm font-medium px-4 py-3.5 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-brand focus:ring-1 focus:ring-brand/30'
  const errorClasses = error ? 'border-red-400' : 'border-gray-200'

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={fieldId}
        className="text-xs font-bold tracking-widest uppercase text-gray-500"
      >
        {label}
        {required && <span className="text-brand ml-0.5">*</span>}
      </label>

      {type === 'select' && options ? (
        <select
          id={fieldId}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${baseClasses} ${errorClasses} appearance-none cursor-pointer`}
        >
          <option value="">Select...</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          id={fieldId}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
          className={`${baseClasses} ${errorClasses} resize-none`}
        />
      ) : (
        <input
          id={fieldId}
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${baseClasses} ${errorClasses}`}
        />
      )}

      {error && (
        <p className="text-xs font-medium text-red-500 mt-0.5">{error}</p>
      )}
    </div>
  )
}
