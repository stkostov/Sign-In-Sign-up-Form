import type React from "react"
import { FormType } from "./formType"

type Props = {
    email: string
    password: string
    emailError: string
    passwordError: string
    onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    onPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
    onToggleForm:() => void
}

export function LoginForm({ email, password, emailError, passwordError, onEmailChange, onPasswordChange, onSubmit, onToggleForm }: Props) {
    const disabled = !!(emailError || passwordError)
    return (
        <form className="form" onSubmit={onSubmit}>
            <h2 className="form-title">LOGIN PAGE!</h2>
            <FormType
                id="email"
                label="Email:"
                type="email"
                value={email}
                onChange={onEmailChange}
                error={emailError}
            />
            <FormType
                id="password"
                label="Password:"
                type="password"
                value={password}
                onChange={onPasswordChange}
                error={passwordError}
            />
            <button className="form-btn" type="submit" disabled={ disabled }>Log In!</button>
            <button className="change-form-btn" type="button" onClick={ onToggleForm }>Create new account!</button>
        </form>
    )
}