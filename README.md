# Sistema de Gestión de Citas - Frontend

Frontend del sistema de gestión de citas para barbería desarrollado con Vue 3, Vite y Bootstrap 5. Consume la API RESTful de Laravel.

## Descripción

Aplicación para la gestión de citas de barbería. Permite a los usuarios autenticados agendar citas y gestionar los usuarios de manera eficiente.

## Características Principales

- **Sistema de Autenticación** con guards de rutas
- **Interfaz** con Bootstrap 5
- **Agenda de Citas** - Crear y administrar citas con múltiples servicios
- **SPA** - Navegación fluida sin recarga de página
- **Persistencia de Sesión** - LocalStorage para mantener tokens

## Tecnologías Utilizadas

### Frontend
- **Vue 3** (^3.5.22) - Framework JavaScript progresivo
- **Vite** (^7.1.7) - Build tool y dev server ultrarrápido
- **Vue Router** (^4.6.3) - Enrutamiento oficial de Vue
- **Bootstrap** (^5.3.8) - Framework CSS para diseño responsivo
- **Axios** (^1.12.2) - Cliente HTTP para consumir la API

### Herramientas de Desarrollo
- **@vitejs/plugin-vue** - Plugin oficial de Vue para Vite
- **Node.js** v22.21.0

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- Node.js >= 22.21.0
- npm >= 10.x
- Git

## Instalación

### 1. Clonar el Repositorio

```bash
git clone https://github.com/ShelsyAngelica/prueba-tecnica-frontend-shelsy.git
cd prueba-tecnica-frontend-shelsy
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Configurar Variables de Entorno (Opcional)

Si necesitas configurar la URL base de la API, puedes crear un archivo `.env`:

```bash
VITE_API_URL=http://localhost:8000/api
```

### 4. Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173`

### 5. Compilar 

```bash
npm run dev
```


```

## Estructura del Proyecto

```
src/
├── assets/           # Recursos estáticos (imágenes, logos, etc.)
├── components/       # Componentes reutilizables
│   └── Nav.vue      # Componente de navegación
├── views/           # Vistas/Páginas principales
│   ├── Login.vue           # Página de inicio de sesión
│   ├── ListPeople.vue      # Lista y gestión de personas
│   └── Appointment.vue     # Gestión de citas
├── router/          # Configuración de rutas
│   └── index.js    # Definición de rutas y guards
├── App.vue         # Componente raíz
├── main.js         # Punto de entrada de la aplicación
└── style.css       # Estilos globales
```

## Rutas de la Aplicación

| Ruta | Componente | Autenticación | Descripción |
|------|-----------|---------------|-------------|
| `/login` | Login.vue | No | Página de inicio de sesión |
| `/people` | ListPeople.vue | Sí | Gestión de personal (CRUD) |
| `/appointment` | Appointment.vue | Sí | Gestión de citas |

### Protección de Rutas

El proyecto implementa **guards de navegación** que:
- Redirigen a `/login` si el usuario no está autenticado
- Redirigen a `/people` si el usuario ya está autenticado e intenta acceder a `/login`
- Protegen rutas privadas mediante el meta campo `requiresAuth`

## Credenciales de Prueba

Para iniciar sesión en la aplicación, utiliza las credenciales del backend:

**Email:** `admin@local.test`  
**Contraseña:** `secret123`

> **Nota:** Asegúrate de que el backend esté ejecutándose y los seeders estén cargados.

## Conexión con el Backend

La aplicación consume los siguientes endpoints de la API:

### Endpoints Utilizados

- **POST** `/api/login` - Autenticación de usuarios
- **POST** `/api/logout` - Cerrar sesión
- **GET** `/api/people` - Listar personal
- **GET** `/api/appointment` - Listar citas
- **POST** `/api/appointment` - Crear cita
- **GET** `/api/service` - Listar servicios disponibles
- **GET** `/api/positions` - Listar posiciones

### Configuración de Axios

Las peticiones incluyen automáticamente:
- Token de autenticación en headers (`Authorization: Bearer {token}`)
- Base URL configurada para el backend
- Manejo de errores centralizado

## Características por Vista

### Login (`/login`)
- Formulario de autenticación
- Validación de credenciales
- Almacenamiento de token en LocalStorage
- Redirección automática tras login exitoso

### Gestión de Citas (`/appointment`)
- Listado de todas las citas
- Crear nueva cita con:
  - Selección de cliente/empleado
  - Selección múltiple de servicios
  - Fecha y hora
- Ver detalles de citas
- Requiere autenticación


## Scripts Disponibles

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo con HMR
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```

## Variables de Entorno

Puedes configurar las siguientes variables en un archivo `.env`:

```env
# URL base de la API backend
VITE_API_URL=http://localhost:8000/api

# Puerto del servidor de desarrollo (opcional)
VITE_PORT=5173
```

## Buenas Prácticas Implementadas

-**Componentes Modulares** - Separación de lógica y presentación
-**Vue Router Guards** - Protección de rutas privadas
-**Single Responsibility** - Cada componente tiene una única responsabilidad
-**Token Management** - Manejo seguro de autenticación

## Integración con Backend

Este frontend está diseñado para trabajar con el backend de Laravel. Para una experiencia completa:

1. **Inicia el backend primero:**
   ```bash
   cd prueba-tecnica-backend-shelsy
   php artisan serve
   ```

2. **Luego inicia el frontend:**
   ```bash
   cd prueba-tecnica-frontend-shelsy
   npm run dev
   ```

3. **Asegúrate de que el backend esté en:**
   `http://localhost:8000`

## Solución de Problemas

### Error de CORS
Si encuentras errores de CORS, asegúrate de que el backend tenga configurado correctamente el middleware de CORS para aceptar peticiones desde `http://localhost:5173`

### Token Inválido
Si recibes errores de autenticación, limpia el localStorage:
```javascript
localStorage.clear()
```
Luego inicia sesión nuevamente.

### Puerto en Uso
Si el puerto 5173 está ocupado, Vite automáticamente usará el siguiente disponible.

## Contribuciones

Este es un proyecto de prueba técnica. Si deseas contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Autor

**Shelsy Angelica Garcia**

- GitHub: [@ShelsyAngelica](https://github.com/ShelsyAngelica)
- Repositorio Backend: [prueba-tecnica-backend-shelsy](https://github.com/ShelsyAngelica/prueba-tecnica-backend-shelsy)
- Repositorio Frontend: [prueba-tecnica-frontend-shelsy](https://github.com/ShelsyAngelica/prueba-tecnica-frontend-shelsy)

## Licencia

Este proyecto está bajo la Licencia MIT.

## Enlaces Útiles

- [Vue 3 Documentation](https://vuejs.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Vue Router Documentation](https://router.vuejs.org/)
- [Bootstrap 5 Documentation](https://getbootstrap.com/)
- [Axios Documentation](https://axios-http.com/)

