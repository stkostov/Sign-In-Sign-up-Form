import React, { useState } from "react";
import "./App.css";
import { LoginForm } from "./components/loginForm";
import SignUpForm from "./components/registrationForm";

function validatePasswords(password: string, confirmPassword: string) {
  return password === confirmPassword;
}

function regexValidator(pattern: string, text: string) {
  return new RegExp(pattern).test(text)
}

export default function App() {
  const [accountCreation, setAccountCreation] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [usernameErrorMsg, setUsernameErrorMsg] = useState("")
  const [emailErrorMsg, setEmailErrorMsg] = useState("")
  const [passwordErrorMsg, setPasswordErrorMsg] = useState("")
  const [confirmPasswordErrorMsg, setConfirmPasswordErrorMsg] = useState("")

  function toggleForm() {
    setAccountCreation((v) => !v);
  }

  function handleLoginSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // look in the localStorage
  }

  function handleSignUpSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validatePasswords(password, confirmPassword)) {
      throw new Error("Match the passwords!")
    }
    // add to localStorage
  }

  function handleEmailChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    setEmail(value)

    const emailPattern = "^[\\w.-]+@[\\w.-]+\\.[A-Za-z]{2,}$"

    if(!value) {
      setEmailErrorMsg("Cannot be empty!")
    }
    else if (!regexValidator(emailPattern, value)) {
      setEmailErrorMsg("Please enter a valid email address")
    } else {
      setEmailErrorMsg("")
    }
  }

  function handlePasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setPassword(value);

    const passwordPattern = "^(?=.*\\d).{8,}$";

    if(!value) {
      setPasswordErrorMsg("Cannot be empty!")
    }
    else if (!regexValidator(passwordPattern, value)) {
      setPasswordErrorMsg("Password must be at least 8 characters long and have at least one number!")
    } else {
      setPasswordErrorMsg("")
    }
  }

  function handleUsernameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    setUsername(value)

    if(!value) {
      setUsernameErrorMsg("Cannot be empty!")
    } else {
      setUsernameErrorMsg("")
    }
  }

  function handleConfirmPasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    setConfirmPassword(value)

    if(!value) {
      setConfirmPasswordErrorMsg("Cannot be empty!")
    }
    else if(value !== password) {
      setConfirmPasswordErrorMsg("Passwords must match!")
    } else {
      setConfirmPasswordErrorMsg("")
    }
  }

  return (
    <div className="background">
      <span className="ball"></span>
      <span className="ball"></span>
      <span className="ball"></span>
      <span className="ball"></span>
      <span className="ball"></span>
      <span className="ball"></span>
      <span className="ball"></span>
      <span className="ball"></span>

      <div className="container">
        {accountCreation ? (
          <LoginForm
            email={email}
            password={password}
            emailError={emailErrorMsg}
            passwordError={passwordErrorMsg}
            onEmailChange={handleEmailChange}
            onPasswordChange={handlePasswordChange}
            onSubmit={handleLoginSubmit}
            onToggleForm={toggleForm}
          />
        ) : (
          <SignUpForm
            username={username}
            email={email}
            password={password}
            confirmPassword={confirmPassword}
            usernameError={usernameErrorMsg}
            emailError={emailErrorMsg}
            passwordError={passwordErrorMsg}
            confirmPasswordError={confirmPasswordErrorMsg}
            onUsernameChange={handleUsernameChange}
            onEmailChange={handleEmailChange}
            onPasswordChange={handlePasswordChange}
            onConfirmPasswordChange={handleConfirmPasswordChange}
            onSubmit={handleSignUpSubmit}
            onToggleForm={toggleForm}
          />
        )}
      </div>
    </div>
  );
}
