<<<<<<< HEAD
Auth System - Fullstack Project
Descripción

Sistema de autenticación completo que incluye:

Registro y login de usuarios.

Roles: user y admin.

Endpoints protegidos con JWT (/me, /admin).

Frontend simple que consume la API mostrando dashboard, info de usuario y pruebas de admin.

Tecnologías

Backend: Node.js, TypeScript, Express, MongoDB, Mongoose, JWT, bcrypt

Frontend: HTML, CSS, JavaScript (Vanilla)

Herramientas: Thunder Client/ Postman, Live Server

Estructura del proyecto
project-auth-system/
├─ backend-api/
│  ├─ src/
│  │  ├─ app.ts
│  │  ├─ server.ts
│  │  ├─ config/database.ts
│  │  └─ modules/auth/
│  │     ├─ auth.controller.ts
│  │     ├─ auth.service.ts
│  │     ├─ auth.routes.ts
│  │     ├─ auth.middleware.ts
│  │     ├─ role.middleware.ts
│  │     ├─ generateToken.ts
│  │     ├─ generateVerification.ts
│  │     ├─ hashPassword.ts
│  │     └─ user.model.ts
│  ├─ package.json
│  ├─ package-lock.json
│  ├─ tsconfig.json
│  └─ .env
├─ frontend-app/
│  ├─ index.html
│  ├─ dashboard.html
│  ├─ css/style.css
│  └─ js/
│     ├─ auth.js
│     └─ dashboard.js
└─ README.md
Instalación y ejecución
Backend

Entren a la carpeta backend-api/:

cd backend-api

Instalen las dependencias:

npm install

Configurar .env:

MONGO_URI=mongodb://localhost:27017/auth-api
PORT=5000
JWT_SECRET=shadow_secret_ultra_pro

Levantar servidor:

npm run dev
Frontend

Entrar a frontend-app/

Abran index.html con Live Server (puerto recomendado: 5500)

El frontend consumirá automáticamente la API en http://localhost:5000/api/auth

Endpoints Backend
Método	Ruta	Descripción	Acceso
POST	/api/auth/register	Registrar usuario	Público
POST	/api/auth/login	Login usuario	Público
GET	/api/auth/me	Info usuario logueado	Usuario auth
GET	/api/auth/admin	Solo admin, devuelve mensaje admin	Admin
Roles

user → acceso básico, puede ver /me

admin → acceso completo, puede ver /me y /admin

Pruebas

Registro normal → token guardado en localStorage

Login → redirige a dashboard

/me → muestra info del usuario (username, email, role)

/admin → solo accesible por admin

Logout → elimina token y vuelve a login

Frontend

index.html → Login / Register

dashboard.html → Muestra info de usuario y botón admin si corresponde

JS conectado al backend vía fetch con token JWT

Autor

Nick (ShadowAK47) – Backend Developer

GitHub: <https://github.com/alemanlopez/Nick-lopez>

LinkedIn: <https://www.linkedin.com/in/nick-lopez-63aa783a0?utm_source=share_via&utm_content=profile&utm_medium=member_android>

NOTA:
En este proyecto he usado el nombre “Shadow” en ejemplos de usuarios y tokens porque me gusta y uso habitualmente como pronombre en juegos,users,etc...
¡Pero pueden sentirse libres de usar sus propios nombres, correos o cualquier dato! Todo funciona igual.
=======
# project-auth-system
>>>>>>> f80aa3da43f2b0082451444293bba914c137a377
