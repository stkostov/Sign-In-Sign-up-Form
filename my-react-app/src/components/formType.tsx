import type React from "react"

type Props = {
    id: string
    label: string
    type: "email" | "password" | "text"
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    value: string
    error: string
}

export function FormType({ id, label, type, onChange, value, error}: Props) {

    return (
    <div className="form-group">
        <label htmlFor={ id } className="form-label">{ label } </label>
        <input
            value={ value}
            onChange={ onChange }
            type={ type }
            className="form-input"
            id={ id }
        />
        <div className="error-wrap" aria-live="polite">
            <p id="email-help" className={`fade-msg ${!!error ? "show" : ""}`}>
                {error}
            </p>
        </div>
    </div>
    )
}