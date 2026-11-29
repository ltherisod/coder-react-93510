# E-commerce con React y Firebase

Proyecto desarrollado durante el curso de React de Coderhouse, en el que construimos una aplicación de e-commerce incorporando progresivamente las funcionalidades y conceptos trabajados durante las clases.

## Tecnologías utilizadas

- React 19
- Vite
- JavaScript
- React Router DOM
- React Bootstrap
- React Icons
- Context API
- Firebase
- Cloud Firestore
- Firebase Authentication

## Funcionalidades implementadas

- Listado de productos obtenidos desde Firestore.
- Filtrado de productos por categorías.
- Visualización del detalle de cada producto.
- Selector de cantidades.
- Carrito de compras administrado mediante Context API.
- Cálculo de cantidades y total de compra.
- Formulario de checkout con validaciones.
- Generación de órdenes de compra en Firestore.
- Registro e inicio de sesión de usuarios.
- Cierre de sesión.
- Persistencia de la sesión.
- Protección de rutas.
- Manejo de errores y estados de carga.
- Asociación de órdenes de compra con usuarios autenticados.

## Firebase Authentication

Se incorpora Firebase Authentication para gestionar el registro, inicio y cierre de sesión de los usuarios mediante correo electrónico y contraseña.

La lógica de autenticación se centraliza en `AuthContext`, permitiendo compartir la información del usuario y las funciones de autenticación entre los diferentes componentes de la aplicación.

### Funciones utilizadas

| Función | Descripción |
|---|---|
| `getAuth()` | Obtiene la instancia del servicio de autenticación. |
| `createUserWithEmailAndPassword()` | Registra un nuevo usuario e inicia su sesión automáticamente. |
| `signInWithEmailAndPassword()` | Permite iniciar sesión con una cuenta existente. |
| `signOut()` | Cierra la sesión del usuario. |
| `onAuthStateChanged()` | Escucha los cambios en el estado de autenticación. |

### Componentes relacionados con la autenticación

- `AuthContext.jsx`: administra el estado global de autenticación y las funciones de registro, inicio y cierre de sesión.
- `Register.jsx`: formulario de registro con validaciones.
- `Login.jsx`: formulario de inicio de sesión con manejo de errores.
- `ProtectedRoute.jsx`: controla el acceso a rutas que requieren autenticación.
- `NavBarRBS.jsx`: muestra dinámicamente las opciones de navegación según el estado de autenticación.
- `authErrors.js`: transforma los códigos de error de Firebase en mensajes comprensibles para el usuario.
- `firebase.js`: inicializa Firebase y exporta los servicios de Firestore y Authentication.

## Navegación y rutas

La navegación se implementa utilizando React Router DOM.

| Ruta | Descripción | Acceso |
|---|---|---|
| `/` | Listado de productos | Público |
| `/category/:type` | Productos por categoría | Público |
| `/item/:id` | Detalle del producto | Público |
| `/cart` | Carrito de compras | Público |
| `/login` | Inicio de sesión | Público |
| `/register` | Registro de usuarios | Público |
| `/checkout` | Finalización de compra | Protegido |
| `*` | Página de error | Público |

Los usuarios pueden navegar por los productos y agregar artículos al carrito sin iniciar sesión. Sin embargo, para finalizar una compra deberán estar autenticados.

Si un usuario intenta acceder al checkout sin iniciar sesión, será redirigido al login. Una vez autenticado, regresará automáticamente al checkout.

## Integración con Cloud Firestore

Cloud Firestore se utiliza para almacenar y consultar información de la aplicación.

### Colecciones

- `products`: almacenamiento de los productos del e-commerce.
- `orders`: almacenamiento de las órdenes de compra.

Cada orden de compra incluye:

- Identificador del usuario autenticado (`userId`).
- Correo electrónico del usuario (`userEmail`).
- Datos del comprador.
- Productos adquiridos.
- Total de la compra.
- Fecha de creación de la orden.

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/ltherisod/coder-react-93510.git
```

Ingresar a la carpeta del proyecto:

```bash
cd coder-react-93510
```

Cambiar a la rama que contiene Firebase Authentication:

```bash
git checkout clase-7-auth
```

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

## Video complementario: Firebase Authentication

En el siguiente video se explica paso a paso cómo incorporar Firebase Authentication al proyecto de React.

Contenido del video:

- Configuración de Authentication desde Firebase Console.
- Habilitación del proveedor de correo electrónico y contraseña.
- Conexión de Authentication con React.
- Creación del contexto de autenticación.
- Funciones de registro, inicio y cierre de sesión.
- Observación del estado de autenticación.
- Validaciones y manejo de errores.
- Protección de rutas.
- Integración del usuario autenticado con el checkout.

**[Ver video de Firebase Authentication en Google Drive](https://drive.google.com/drive/folders/1hwpcvyCzpYu4TtNEGsPU-G_vLO_IUl5y?usp=sharing)**

## Documentación oficial

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router DOM](https://reactrouter.com/)
- [React Bootstrap](https://react-bootstrap.github.io/)
- [Firebase](https://firebase.google.com/docs)
- [Cloud Firestore](https://firebase.google.com/docs/firestore)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Autenticación con correo electrónico y contraseña](https://firebase.google.com/docs/auth/web/password-auth)

## Finalidad del proyecto

Este repositorio tiene una finalidad educativa y acompaña el desarrollo de las clases del curso de React.

Su objetivo es comprender la implementación de un e-commerce utilizando React, Context API, React Router DOM y los servicios de Firebase.

---

**Profesora:** Laura Therisod  
**Curso:** React – Coderhouse  
**Comisión:** 93510
