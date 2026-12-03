import { useState } from 'react'
import { Button } from 'primereact/button'
import { Checkbox } from 'primereact/checkbox'
import { Password } from 'primereact/password'
import { InputText } from 'primereact/inputtext'
import './Login.css'

function Login() {
  const [recordarme, setRecordarme] = useState(false)
  const [aviso, setAviso] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setAviso('El acceso estará disponible cuando se conecte el servicio de autenticación.')
  }

  return (
    <main className="login-page">
      <section className="login-brand" aria-label="TOQUE">
        <div className="login-brand-top">
          <div className="login-logo">
            <span className="login-logo-mark" aria-hidden="true">T</span>
            <span>TOQUE</span>
          </div>
        </div>

        <div className="login-brand-copy">
          <p className="login-kicker">Sistema de operación</p>
          <h1>Tu negocio,<br />en <span>control.</span></h1>
          <p>
            Caja, cocina e inventario en un solo lugar. Menos tareas manuales,
            más claridad para tu equipo.
          </p>
        </div>

        <footer className="login-brand-footer">
          OPERACIÓN CLARA · EQUIPOS CONECTADOS
        </footer>
      </section>

      <section className="login-panel" aria-labelledby="login-title">
        <div className="login-form-wrap">
          <header className="login-form-heading">
            <h2 id="login-title">Bienvenido de nuevo</h2>
            <p>Ingresa a tu espacio de trabajo.</p>
          </header>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="correo">Correo electrónico</label>
              <InputText
                id="correo"
                name="correo"
                type="email"
                autoComplete="username"
                placeholder="nombre@negocio.com"
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="contrasena">Contraseña</label>
              <div className="login-password-wrap">
                <Password
                  inputId="contrasena"
                  name="contrasena"
                  toggleMask
                  feedback={false}
                  autoComplete="current-password"
                  placeholder="Ingresa tu contraseña"
                  required
                />
              </div>
            </div>

            <div className="login-options">
              <label className="login-remember" htmlFor="recordarme">
                <Checkbox
                  inputId="recordarme"
                  name="recordarme"
                  checked={recordarme}
                  onChange={(event) => setRecordarme(event.checked)}
                  className="login-checkbox"
                />
                <span>Recordarme</span>
              </label>
              <button
                className="login-forgot"
                type="button"
                onClick={() => setAviso('La recuperación de contraseña estará disponible al conectar la autenticación.')}
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            <Button className="login-submit" type="submit" label="Ingresar" />
            {aviso && <p className="login-notice" role="status">{aviso}</p>}
          </form>

          <p className="login-form-footer">
            Acceso para equipos de cafeterías, bares y restaurantes.
          </p>
        </div>
      </section>
    </main>
  )
}

export default Login