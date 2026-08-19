import { useState } from 'react'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User
} from 'lucide-react'
import './App.css'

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

        {/* ==============================
            PAINEL VISUAL
        ============================== */}

        <div className="visual-panel">

          <div className="shape shape-one"></div>
          <div className="shape shape-two"></div>
          <div className="shape shape-three"></div>

          <div className="visual-content">

            <span className="visual-tag">
              SEJA BEM-VINDO
            </span>

            <h1>
              Bem-vindo de volta.
            </h1>

            <p>
              Acesse sua conta e continue sua experiência
              de forma simples, segura e rápida.
            </p>

          </div>

        </div>


        {/* ==============================
            PAINEL DO FORMULÁRIO
        ============================== */}

        <div
          className={`form-panel ${
            showForgotPassword
              ? 'forgot-mode'
              : isRegistering
                ? 'register-mode'
                : 'login-mode'
          }`}
        >

          {/* ==================================================
              RECUPERAÇÃO DE SENHA
          ================================================== */}

          {showForgotPassword ? (

            <>
              <h2>
                Recuperar senha
              </h2>

              <p>
                Digite seu e-mail e enviaremos um link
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
                      title="Digite um e-mail válido. Exemplo: nome@gmail.com"
                    />

                  </div>

                </div>


                <button type="submit">
                  Enviar link
                </button>

              </form>


              <p className="register-text">

                Lembrou da senha?{' '}

                <button
                  type="button"
                  onClick={handleBackToLogin}
                >
                  Voltar para o login
                </button>

              </p>
            </>

          ) : isRegistering ? (

            /* ==================================================
               CADASTRO
            ================================================== */

            <>
              <h2>
                Criar conta
              </h2>

              <p>
                Preencha seus dados para começar.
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
                      title="Digite seu nome completo."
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
                      title="Digite um e-mail válido. Exemplo: nome@gmail.com"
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
                      type={
                        showPassword
                          ? 'text'
                          : 'password'
                      }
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


                {/* BOTÃO */}

                <button type="submit">
                  Criar conta
                </button>

              </form>


              {/* VOLTAR PARA LOGIN */}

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

            /* ==================================================
               LOGIN
            ================================================== */

            <>
              <h2>
                Entrar
              </h2>

              <p>
                Entre com seus dados para continuar.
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
                      title="Digite um e-mail válido. Exemplo: nome@gmail.com"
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
                      type={
                        showPassword
                          ? 'text'
                          : 'password'
                      }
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
                  Esqueceu a senha?
                </button>


                {/* ENTRAR */}

                <button type="submit">
                  Entrar
                </button>

              </form>


              {/* CRIAR CONTA */}

              <p className="register-text">

                Não possui uma conta?{' '}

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