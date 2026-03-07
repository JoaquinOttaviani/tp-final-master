const Acerca = () => {
  return (
    <section className="acerca">

      <h1>Acerca del proyecto</h1>

      <section>
        <h2>Explicación del proyecto</h2>
        <p>
          Este proyecto consiste en una aplicación web que simula el funcionamiento
          de un chat similar a los utilizados en dispositivos móviles.
        </p>
        <p>
          La aplicación permite visualizar una lista de contactos, seleccionar
          una conversación y enviar mensajes dentro de la interfaz del chat.
        </p>
        <p>
          Además, se implementó un sistema básico de autenticación donde los
          usuarios deben iniciar sesión o registrarse para acceder a las
          funcionalidades principales de la aplicación.
        </p>
      </section>

      <section>
        <h2>Partes principales de la aplicación</h2>

        <h3>Login</h3>
        <p>
          Permite a los usuarios iniciar sesión en la aplicación utilizando
          su correo electrónico y contraseña.
        </p>

        <h3>Registro de usuario</h3>
        <p>
          Permite crear un nuevo usuario dentro de la aplicación con
          validaciones básicas del lado del cliente.
        </p>

        <h3>Lista de contactos</h3>
        <p>
          Muestra los usuarios disponibles para iniciar una conversación
          dentro del chat.
        </p>

        <h3>Vista de conversación</h3>
        <p>
          Permite visualizar los mensajes intercambiados y enviar nuevos
          mensajes dentro del chat.
        </p>
      </section>

      <section>
        <h2>Tecnologías utilizadas</h2>

        <h3>React</h3>
        <p>
          Biblioteca utilizada para construir la interfaz de usuario basada
          en componentes reutilizables.
        </p>

        <h3>React Router DOM</h3>
        <p>
          Permite gestionar la navegación entre distintas páginas dentro
          de la aplicación.
        </p>

        <h3>Context API</h3>
        <p>
          Se utiliza para manejar el estado global de la aplicación y
          compartir datos entre distintos componentes.
        </p>

        <h3>Local Storage</h3>
        <p>
          Se utiliza para simular persistencia de datos en el navegador y
          mantener la sesión del usuario.
        </p>

        <h3>JavaScript (ES6)</h3>
        <p>
          Lenguaje principal utilizado para la lógica de la aplicación.
        </p>
      </section>

      <section>
        <h2>Decisiones de desarrollo</h2>
        <p>
          Para simplificar el desarrollo se utilizó Local Storage para
          simular la persistencia de usuarios en lugar de un backend real.
        </p>
        <p>
          El estado global de la aplicación se maneja mediante Context API,
          permitiendo compartir información entre distintos componentes.
        </p>
        <p>
          También se implementaron rutas protegidas para evitar que usuarios
          no autenticados accedan a ciertas secciones de la aplicación.
        </p>
      </section>

      <section>
        <h2>Observaciones personales</h2>
        <p>
          Este proyecto permitió poner en práctica conceptos importantes
          del desarrollo frontend con React, como el manejo de estado,
          la navegación entre páginas y la organización de componentes.
        </p>
      </section>

      <section>
        <h2>Dificultades encontradas</h2>
        <p>
          Durante el desarrollo surgieron algunos desafíos relacionados con
          la implementación de rutas protegidas, el manejo del Context API
          y la persistencia de datos utilizando Local Storage.
        </p>
      </section>

    </section>
  )
}

export { Acerca }