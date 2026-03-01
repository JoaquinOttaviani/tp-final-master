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
  


return (
    <section>
  <h2>Registro</h2>

  <form>
    <input
      type="text"
      name="name"
      placeholder="Nombre"
    />

    <input
      type="email"
      name="email"
      placeholder="Email"
    />

    <input
      type="password"
      name="password"
      placeholder="Contraseña"
    />

    <button>Registrarse</button>
  </form>
</section>
  )
}

export { Registro }