import type React from "react"
import { FormType } from "./formType"

type Props = {
    email: string
    username: string
    password: string
    confirmPassword: string
    emailError: string
    usernameError: string
    passwordError: string
    confirmPasswordError: string
    onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    onUsernameChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    onPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    onConfirmPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
    onToggleForm:() => void
}

export default function SignUpForm({ username, email, password, confirmPassword, usernameError, emailError, passwordError, confirmPasswordError, onUsernameChange, onEmailChange, onPasswordChange, onConfirmPasswordChange, onSubmit, onToggleForm }: Props) {
  const disabled = !!(usernameError || emailError || passwordError || confirmPasswordError)

  return (
    <form className="form" onSubmit={onSubmit}>
      <h2 className="form-title">SIGN UP PAGE!</h2>
      <FormType
        id="username"
        label="Username:"
        type="text"
        value={username}
        onChange={onUsernameChange}
        error={usernameError}
      />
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
      <FormType
        id="confirm-password"
        label="Confirm Password:"
        type="password"
        value={confirmPassword}
        onChange={onConfirmPasswordChange}
        error={confirmPasswordError}
      />
      <button className="form-btn" type="submit" disabled={disabled}>
        Sign Up!
      </button>
      <button className="change-form-btn" type="button" onClick={onToggleForm}>
        Already have an account?
      </button>
    </form>
  );

}