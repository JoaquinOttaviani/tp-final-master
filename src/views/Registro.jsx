import { useState, useContext } from "react"
import { ChatContext } from "../context/ChatContext"
import { useNavigate } from "react-router-dom"

const Registro = () => {
const [form, setForm] = useState({
  name: "",
  email: "",
  password: ""
})

const [errors, setErrors] = useState({})

const { register } = useContext(ChatContext)
const navigate = useNavigate()

const handleChange = (e) => {
  const { name, value } = e.target
  setForm((prev) => ({
    ...prev,
    [name]: value
  }))
}

const validate = (values) => {
  const newErrors = {}

  // Nombre: obligatorio, min 3
  if (!values.name.trim()) {
    newErrors.name = "El nombre es obligatorio"
  } else if (values.name.trim().length < 3) {
    newErrors.name = "El nombre debe tener mínimo 3 caracteres"
  }
  
 // Email: obligatorio, formato válido
  if (!values.email) {
  newErrors.email = "El email es obligatorio"
} else if (!values.email.includes("@") || !values.email.includes(".")) {
  newErrors.email = "Formato de email inválido"
}

// Password: obligatorio, min 6
  if (!values.password) {
    newErrors.password = "La contraseña es obligatoria"
  } else if (values.password.length < 6) {
    newErrors.password = "La contraseña debe tener mínimo 6 caracteres"
  }

 return newErrors
}


const handleSubmit = (e) => {
  e.preventDefault()

  const validationErrors = validate(form)
  setErrors(validationErrors)

  if (Object.keys(validationErrors).length > 0) return

  const success = register(form)

if (!success) {
  setErrors({ email: "Ese email ya está registrado" })
  return
}

navigate("/")
}

return (
    <section>
  <h2 className="title-registro">Registro</h2>

<form onSubmit={handleSubmit}>
<input
  type="text"
  name="name"
  placeholder="Nombre"
  value={form.name}
  onChange={handleChange}
/>
{errors.name && <p className="error-form">{errors.name}</p>}

<input
  type="email"
  name="email"
  placeholder="Email"
  value={form.email}
  onChange={handleChange}
/>
{errors.email && <p className="error-form">{errors.email}</p>}


<input
  type="password"
  name="password"
  placeholder="Contraseña"
  value={form.password}
  onChange={handleChange}
/>
{errors.password && <p className="error-form">{errors.password}</p>}


    <button>Registrarse</button>
  </form>
</section>
  )
}

export { Registro }