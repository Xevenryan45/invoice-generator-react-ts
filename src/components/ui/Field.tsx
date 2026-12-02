import type { InputHTMLAttributes } from 'react'

type FieldProps = {
  label: string
  hint?: string
} & InputHTMLAttributes<HTMLInputElement>

export default function Field({ label, hint, ...inputProps }: FieldProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...inputProps} />
      {hint && <small>{hint}</small>}
    </label>
  )
}
