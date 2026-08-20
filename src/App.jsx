import { useState } from 'react'

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User
} from 'lucide-react'

import './App.css'

function GoogleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="brand-icon google-icon"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M21.35 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.69 2.91-4.18 2.91-7.42Z"
      />
      <path
        fill="#34A853"
        d="M12 21.5c2.63 0 4.84-.87 6.45-2.36l-3.14-2.45c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.3v2.53A9.75 9.75 0 0 0 12 21.5Z"
      />
      <path
        fill="#FBBC05"
        d="M6.54 13.58A5.86 5.86 0 0 1 6.23 12c0-.55.1-1.08.31-1.58V7.89H3.3A9.5 9.5 0 0 0 2.25 12c0 1.49.36 2.9 1.05 4.11l3.24-2.53Z"
      />
      <path
        fill="#EA4335"
        d="M12 6.39c1.43 0 2.71.49 3.72 1.45l2.79-2.79C16.84 3.48 14.63 2.5 12 2.5a9.75 9.75 0 0 0-8.7 5.39l3.24 2.53C7.31 8.11 9.46 6.39 12 6.39Z"
      />
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="brand-icon apple-icon"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M17.05 12.54c-.02-2.33 1.9-3.45 1.99-3.5a4.28 4.28 0 0 0-3.37-1.82c-1.42-.15-2.78.85-3.5.85-.73 0-1.85-.83-3.04-.81a4.48 4.48 0 0 0-3.77 2.3c-1.63 2.83-.41 7 1.17 9.3.77 1.13 1.69 2.39 2.9 2.34 1.17-.05 1.61-.75 3.02-.75 1.41 0 1.81.75 3.03.72 1.26-.02 2.06-1.14 2.81-2.27a9.33 9.33 0 0 0 1.28-2.63 4.08 4.08 0 0 1-2.52-3.73Z"
      />
      <path
        fill="currentColor"
        d="M14.72 5.67a4.17 4.17 0 0 0 .95-3.02 4.24 4.24 0 0 0-2.74 1.42 3.97 3.97 0 0 0-.98 2.89 3.5 3.5 0 0 0 2.77-1.29Z"
      />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="brand-icon facebook-icon"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.03 10.13 11.93v-8.43H7.08v-3.5h3.05V9.4c0-3.03 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.88v2.27h3.33l-.53 3.5h-2.8V24C19.61 23.1 24 18.09 24 12.07Z"
      />
    </svg>
  )
}

function App() {
  const [isRegistering, setIsRegistering] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showForgotPassword, setShowForgotPassword] = useState(false)

  const handleBackToLogin = () => {
    setShowForgotPassword(false)
    setIsRegistering(false)
    setShowPassword(false)
  }

  const handleGoToRegister = () => {
    setShowForgotPassword(false)
    setIsRegistering(true)
    setShowPassword(false)
  }

  const handleGoToLogin = () => {
    setShowForgotPassword(false)
    setIsRegistering(false)
    setShowPassword(false)
  }

  return (
    <main className="auth-container">
      <section className="auth-panel">

        {/* PAINEL VISUAL */}

        <div className="visual-panel">

          <div className="shape shape-one"></div>
          <div className="shape shape-two"></div>
          <div className="shape shape-three"></div>
          <div className="shape shape-four"></div>

          <div className="brand-logo">
            AURA
          </div>

          <div className="visual-content">

            <span className="visual-tag">
              AURA — MODA CONTEMPORÂNEA
            </span>

            <h1>
              Vista sua
              <br />
              essência.
            </h1>

            <p>
              Descubra uma experiência de moda pensada
              para quem valoriza estilo, autenticidade
              e simplicidade.
            </p>

          </div>

          <div className="visual-footer">
            <span>COLEÇÃO 2026</span>
            <span>ESTILO &amp; ESSÊNCIA</span>
          </div>

        </div>

        {/* PAINEL DO FORMULÁRIO */}

        <div
          className={`form-panel ${
            showForgotPassword
              ? 'forgot-mode'
              : isRegistering
                ? 'register-mode'
                : 'login-mode'
          }`}
        >

          {/* RECUPERAÇÃO DE SENHA */}

          {showForgotPassword ? (
            <>
              <div className="form-brand">
                AURA
              </div>

              <h2>
                Recuperar acesso
              </h2>

              <p className="form-description">
                Informe seu e-mail e enviaremos um link
                para você redefinir sua senha.
              </p>

              <form>
                <div className="input-group">

                  <label htmlFor="forgot-email">
                    E-mail
                  </label>

                  <div className="input-wrapper">

                    <Mail
                      className="input-icon"
                      size={18}
                    />

                    <input
                      type="email"
                      id="forgot-email"
                      placeholder="Digite seu e-mail"
                      required
                      pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                      title="Digite um e-mail válido."
                    />

                  </div>

                </div>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Enviar link
                </button>

              </form>

              <p className="register-text">
                Lembrou da senha?{' '}

                <button
                  type="button"
                  onClick={handleBackToLogin}
                >
                  Voltar para o acesso
                </button>
              </p>
            </>

          ) : isRegistering ? (

            /* CADASTRO */

            <>
              <div className="form-brand">
                AURA
              </div>

              <h2>
                Crie sua conta
              </h2>

              <p className="form-description">
                Faça parte da AURA e descubra uma nova
                experiência de estilo.
              </p>

              <form>

                {/* NOME */}

                <div className="input-group">

                  <label htmlFor="register-name">
                    Nome
                  </label>

                  <div className="input-wrapper">

                    <User
                      className="input-icon"
                      size={18}
                    />

                    <input
                      type="text"
                      id="register-name"
                      placeholder="Digite seu nome"
                      required
                      minLength="3"
                    />

                  </div>

                </div>

                {/* E-MAIL */}

                <div className="input-group">

                  <label htmlFor="register-email">
                    E-mail
                  </label>

                  <div className="input-wrapper">

                    <Mail
                      className="input-icon"
                      size={18}
                    />

                    <input
                      type="email"
                      id="register-email"
                      placeholder="Digite seu e-mail"
                      required
                      pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                    />

                  </div>

                </div>

                {/* SENHA */}

                <div className="input-group">

                  <label htmlFor="register-password">
                    Senha
                  </label>

                  <div className="input-wrapper">

                    <Lock
                      className="input-icon"
                      size={18}
                    />

                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="register-password"
                      placeholder="Crie uma senha"
                      required
                      minLength="8"
                      pattern="(?=.*[A-Za-z])(?=.*\d).{8,}"
                      title="A senha deve ter pelo menos 8 caracteres, incluindo uma letra e um número."
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      aria-label={
                        showPassword
                          ? 'Ocultar senha'
                          : 'Mostrar senha'
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>

                </div>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Criar minha conta
                </button>

              </form>

              <p className="register-text">
                Já possui uma conta?{' '}

                <button
                  type="button"
                  onClick={handleGoToLogin}
                >
                  Entrar
                </button>
              </p>
            </>

          ) : (

            /* LOGIN */

            <>
              <div className="form-brand">
                AURA
              </div>

              <h2>
                Bem-vindo à AURA
              </h2>

              <p className="form-description">
                Entre na sua conta e continue sua experiência.
              </p>

              <form>

                {/* E-MAIL */}

                <div className="input-group">

                  <label htmlFor="login-email">
                    E-mail
                  </label>

                  <div className="input-wrapper">

                    <Mail
                      className="input-icon"
                      size={18}
                    />

                    <input
                      type="email"
                      id="login-email"
                      placeholder="Digite seu e-mail"
                      required
                      pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                      title="Digite um e-mail válido."
                    />

                  </div>

                </div>

                {/* SENHA */}

                <div className="input-group">

                  <label htmlFor="login-password">
                    Senha
                  </label>

                  <div className="input-wrapper">

                    <Lock
                      className="input-icon"
                      size={18}
                    />

                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="login-password"
                      placeholder="Digite sua senha"
                      required
                      minLength="8"
                      pattern="(?=.*[A-Za-z])(?=.*\d).{8,}"
                      title="A senha deve ter pelo menos 8 caracteres, incluindo uma letra e um número."
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      aria-label={
                        showPassword
                          ? 'Ocultar senha'
                          : 'Mostrar senha'
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>

                </div>

                {/* ESQUECEU A SENHA */}

                <button
                  type="button"
                  className="forgot-password"
                  onClick={() =>
                    setShowForgotPassword(true)
                  }
                >
                  Esqueceu sua senha?
                </button>

                {/* ENTRAR */}

                <button
                  type="submit"
                  className="primary-button"
                >
                  Continuar
                </button>

              </form>

              {/* LOGIN SOCIAL */}

              <div className="social-login">

                <div className="social-divider">
                  <span>ou continue com</span>
                </div>

                <div className="social-buttons">

                  <button
                    type="button"
                    className="social-button"
                    aria-label="Continuar com Google"
                  >
                    <GoogleIcon />

                    <span>
                      Google
                    </span>
                  </button>

                  <button
                    type="button"
                    className="social-button"
                    aria-label="Continuar com Apple"
                  >
                    <AppleIcon />

                    <span>
                      Apple
                    </span>
                  </button>

                  <button
                    type="button"
                    className="social-button"
                    aria-label="Continuar com Facebook"
                  >
                    <FacebookIcon />

                    <span>
                      Facebook
                    </span>
                  </button>

                </div>

              </div>

              {/* CRIAR CONTA */}

              <p className="register-text">
                Ainda não faz parte da AURA?{' '}

                <button
                  type="button"
                  onClick={handleGoToRegister}
                >
                  Criar conta
                </button>
              </p>

            </>
          )}

        </div>

      </section>
    </main>
  )
}

export default App