# 🎓 Escuela SPA - Sistema de Gestión Educativa

¡Bienvenido a **Escuela SPA**! Una aplicación web moderna construida con **Angular** para la administración centralizada de instituciones educativas. Este proyecto implementa una arquitectura robusta, seguridad por roles y gestión de estado reactiva.

## 🚀 Características Principales

* **🔐 Seguridad JWT:** Autenticación completa con manejo de tokens.
* **👥 Control de Accesos:** Rutas protegidas por Guards según el rol (Admin, Estudiante, Profesor).
* **📚 Gestión Académica:** CRUD completo de cursos y usuarios.
* **📝 Sistema de Matrículas:** Inscripción de cursos en tiempo real utilizando **Angular Signals**.
* **📊 Dashboard Dinámico:** Estadísticas actualizadas y persistencia de datos mediante LocalStorage.
* **⚡ Carga Optimizada:** Implementación de **Lazy Loading** para un rendimiento superior.

## 🛠️ Tecnologías Utilizadas

* **Frontend:** Angular (Standalone Components)
* **Estilos:** CSS3 Moderno (Flexbox / Grid)
* **Estado:** Angular Signals & RxJS
* **Backend Simulado:** JSON Server (REST API)
* **Seguridad:** AuthGuards & Interceptors

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:
* [Node.js](https://nodejs.org/) (Versión 18 o superior)
* [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)

## ⚙️ Instalación y Configuración

1. **Clonar el repositorio:**
   git clone [https://github.com/Ch1n3x1/escuela-spa.git](https://github.com/Ch1n3x1/escuela-spa.git)
   cd escuela-spa
Instalar dependencias:npm install
Configurar el servidor de datos (Backend):Este proyecto utiliza un servidor mock para la API. En una terminal aparte, ejecuta:npm run api
Nota: Esto levantará el servidor en http://localhost:3000Levantar la aplicación (Frontend):En la terminal principal, ejecuta:ng serve
Accede a la app en: http://localhost:4200🔑
Credenciales de Prueba Rol Usuario:
Administrador: admin@escuela.edu Contraseña : 123
Estudiante: Diego@escuela.edu Contraseña : 123
Profesor: profe@escuela.edu Contraseña : 123
📁 Estructura del ProyectoPlaintextsrc/app/
├── core/          # Guards, Interceptors y Servicios Globales
├── features/      # Módulos de carga perezosa (Auth, Dashboard, Cursos, Usuarios)
├── shared/        # Componentes comunes (Sidebar), Directivas y Pipes
└── app.routes.ts  # Configuración jerárquica de rutas
Desarrollado con ❤️ para el Proyecto Final de Interfaces.
---

### 💡 Pasos finales para tu GitHub:
1. **Crea el archivo:** En VS Code, crea un archivo llamado `README.md` (todo en mayúsculas) en la carpeta raíz de tu proyecto.
2. **Pega el contenido:** Pega el bloque de arriba y guarda.
3. **Sube los cambios:**
   git add README.md
   git commit -m "docs: agregar README detallado"
   git push origin main
