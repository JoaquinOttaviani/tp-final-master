# Chat Web - Simulación de aplicación de chat

## Descripción del proyecto

Este proyecto consiste en una aplicación web desarrollada con React que simula el funcionamiento de un sistema de chat similar a los utilizados en dispositivos móviles.

La aplicación permite visualizar una lista de contactos, seleccionar una conversación y enviar mensajes dentro de la interfaz del chat.

Además, incluye un sistema básico de autenticación donde los usuarios deben iniciar sesión o registrarse para poder acceder a las funcionalidades principales de la aplicación.

Este proyecto fue realizado como trabajo práctico dentro de una diplomatura de desarrollo web.

---

## Tecnologías utilizadas

Las principales tecnologías utilizadas en el proyecto son:

- React
- React Router DOM
- Context API
- JavaScript (ES6)
- CSS
- Local Storage

---

## Ejecución del proyecto en entorno local

Para ejecutar el proyecto localmente se deben seguir los siguientes pasos:

1. Clonar el repositorio

git clone URL_DEL_REPOSITORIO

2. Instalar las dependencias

npm install

3. Ejecutar el servidor de desarrollo

npm run dev

4. Abrir el navegador en

http://localhost:5173

---
## Estructura del proyecto

La estructura principal del proyecto está organizada de la siguiente manera:

src/
 ├ components/   → componentes reutilizables de la interfaz
 ├ context/      → manejo del estado global de la aplicación
 ├ router/       → configuración de las rutas
 ├ services/     → datos simulados (mock API)
 ├ styles/       → estilos del proyecto
 └ views/        → páginas principales de la aplicación

---
## Funcionalidades principales

- Inicio de sesión de usuarios
- Registro de nuevos usuarios
- Rutas protegidas para usuarios autenticados
- Visualización de lista de contactos
- Simulación de conversaciones dentro del chat
- Persistencia de sesión utilizando Local Storage

---

## Autor

Joaquin E.Ottaviani