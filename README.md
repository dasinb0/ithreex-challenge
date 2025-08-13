# 🚀 Aplicación de Gestión de Empleados

Una aplicación web completa y moderna para gestionar información de empleados.

## ✨ Características

- **Backend robusto** con Node.js, Express y MongoDB
- **Frontend moderno** con React 18, TypeScript y Tailwind CSS
- **API REST** completa con validación y manejo de errores
- **Interfaz responsive** y intuitiva
- **Organización por áreas** con contadores
- **Vista detallada** de empleados
- **Base de datos** con datos de ejemplo
- **Búsqueda avanzada** con filtros múltiples
- **Estadísticas en tiempo real** por área
- **Validación completa** de datos
- **Seguridad** con CORS, Helmet y rate limiting

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js 20+** - Runtime de JavaScript
- **Express 4** - Framework web
- **MongoDB 7+** - Base de datos NoSQL
- **Mongoose 8** - ODM para MongoDB
- **TypeScript 5** - Tipado estático
- **Joi** - Validación de esquemas
- **Helmet** - Seguridad HTTP
- **CORS** - Cross-Origin Resource Sharing
- **Morgan** - Logging de requests
- **Rate Limiting** - Protección contra spam

### Frontend
- **React 18** - Biblioteca de UI
- **TypeScript 5** - Tipado estático
- **Vite 5** - Build tool y dev server
- **Tailwind CSS 3** - Framework CSS utility-first
- **React Router DOM 6** - Enrutamiento
- **Axios** - Cliente HTTP
- **Lucide React** - Iconos
- **React Query** - Gestión de estado del servidor

## 🚀 Instalación y Configuración

### Prerrequisitos
- **Node.js 18+** instalado
- **MongoDB 7+** instalado y ejecutándose
- **npm** o **yarn** como gestor de paquetes

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <tu-repositorio>
   cd employee-management-app
   ```

2. **Instalar dependencias**
   ```bash
   npm run install:all
   ```

3. **Configurar variables de entorno**
   ```bash
   # Backend
   cd backend
   cp .env.example .env
   
   # Frontend
   cd ../frontend
   cp .env.example .env
   ```

4. **Editar configuración**
   ```bash
   # backend/.env
   MONGODB_URI=mongodb://localhost:27017/employee-management
   PORT=5000
   NODE_ENV=development
   
   # frontend/.env
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Poblar la base de datos con datos de ejemplo**
   ```bash
   npm run db:seed
   ```

6. **Ejecutar la aplicación en modo desarrollo**
   ```bash
   npm run dev
   ```

## 📁 Estructura del Proyecto

```
employee-management-app/
├── backend/                 # Servidor Node.js + Express
│   ├── src/
│   │   ├── controllers/    # Controladores de la API
│   │   │   └── employeeController.ts
│   │   ├── models/         # Modelos de MongoDB
│   │   │   └── Employee.ts
│   │   ├── routes/         # Rutas de la API
│   │   │   └── employeeRoutes.ts
│   │   ├── middleware/     # Middleware personalizado
│   │   │   └── validation.ts
│   │   ├── config/         # Configuración
│   │   │   └── database.ts
│   │   └── app.ts          # Aplicación principal
│   ├── scripts/            # Scripts de base de datos
│   │   └── seedDatabase.ts
│   ├── package.json        # Dependencias del backend
│   ├── tsconfig.json       # Configuración TypeScript
│   └── nodemon.json        # Configuración de desarrollo
├── frontend/                # Aplicación React
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   │   ├── Header.tsx
│   │   │   ├── AreaOverview.tsx
│   │   │   ├── EmployeeList.tsx
│   │   │   ├── EmployeeDetail.tsx
│   │   │   └── ui/
│   │   │       └── Toaster.tsx
│   │   ├── services/       # Servicios de API
│   │   │   └── api.ts
│   │   ├── types/          # Tipos TypeScript
│   │   │   └── employee.ts
│   │   ├── App.tsx         # Componente principal
│   │   ├── main.tsx        # Punto de entrada
│   │   └── index.css       # Estilos globales
│   ├── package.json        # Dependencias del frontend
│   ├── vite.config.ts      # Configuración de Vite
│   ├── tailwind.config.js  # Configuración de Tailwind
│   └── tsconfig.json       # Configuración TypeScript
├── package.json             # Configuración del monorepo
└── README.md               # Documentación
```

## 🎯 Funcionalidades

### Gestión de Empleados
- ✅ **Lista completa** de empleados con paginación
- ✅ **Organización por áreas** de trabajo
- ✅ **Contadores por área** con estadísticas
- ✅ **Información detallada** de cada empleado
- ✅ **Búsqueda avanzada** con filtros múltiples
- ✅ **Validación completa** de datos
- ✅ **Soft delete** para empleados

### Atributos de Empleado
- **Nombre completo** - Validado (2-100 caracteres)
- **Edad** - Rango 18-100 años
- **Área de trabajo** - 8 áreas predefinidas
- **Antigüedad** - Rango 0-50 años
- **Teléfono** - Formato internacional
- **Email** - Único y validado
- **Puesto** - Descripción del cargo
- **Salario** - Monto anual
- **Fecha de inicio** - Fecha de contratación
- **Estado** - Activo/Inactivo

### Áreas de Trabajo Disponibles
- 💻 **Desarrollo** - Equipo de programación
- 📢 **Marketing** - Estrategias de mercado
- 👥 **Recursos Humanos** - Gestión de personal
- 💰 **Ventas** - Equipo comercial
- 🔧 **Soporte Técnico** - Asistencia técnica
- 📊 **Finanzas** - Gestión financiera
- ⚙️ **Operaciones** - Operaciones generales
- 🔬 **Investigación y Desarrollo** - I+D

## 🌐 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Empleados

#### Obtener Todos los Empleados
```http
GET /employees
```
**Respuesta:**
```json
{
  "success": true,
  "count": 25,
  "data": [
    {
      "id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "fullName": "Ana García López",
      "age": 28,
      "area": "Desarrollo",
      "seniority": 5,
      "phone": "+34612345678",
      "email": "ana.garcia@empresa.com",
      "position": "Desarrolladora Full Stack Senior",
      "salary": 45000,
      "startDate": "2019-03-15T00:00:00.000Z",
      "isActive": true,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

#### Obtener Empleado por ID
```http
GET /employees/:id
```

#### Obtener Empleados por Área
```http
GET /employees/area/:area
```

#### Obtener Estadísticas por Área
```http
GET /employees/statistics
```
**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "area": "Desarrollo",
      "count": 4,
      "averageAge": 30.0,
      "averageSeniority": 6.25,
      "averageSalary": 49250.0
    }
  ]
}
```

#### Buscar Empleados
```http
GET /employees/search?q=ana&area=Desarrollo&minAge=25&maxAge=35
```
**Parámetros de búsqueda:**
- `q` - Búsqueda por texto (nombre, puesto, email)
- `area` - Filtro por área
- `minAge` - Edad mínima
- `maxAge` - Edad máxima
- `minSeniority` - Antigüedad mínima
- `maxSeniority` - Antigüedad máxima

#### Crear Nuevo Empleado
```http
POST /employees
Content-Type: application/json

{
  "fullName": "Nuevo Empleado",
  "age": 30,
  "area": "Desarrollo",
  "seniority": 3,
  "phone": "+34612345678",
  "email": "nuevo@empresa.com",
  "position": "Desarrollador Junior",
  "salary": 35000,
  "startDate": "2024-01-15"
}
```

#### Actualizar Empleado
```http
PUT /employees/:id
Content-Type: application/json

{
  "salary": 40000,
  "position": "Desarrollador Mid-Level"
}
```

#### Eliminar Empleado (Soft Delete)
```http
DELETE /employees/:id
```

### Otros Endpoints

#### Health Check
```http
GET /health
```

#### Información de la API
```http
GET /
```

## 🔧 Configuración de Base de Datos

### MongoDB
La aplicación utiliza **MongoDB 7+** como base de datos principal.

**Conexión por defecto:**
```
mongodb://localhost:27017/employee-management
```

**Colecciones:**
- `employees` - Información de empleados

**Índices:**
- `area` - Para consultas por área
- `isActive` - Para filtrar empleados activos
- `email` - Único para evitar duplicados

### Datos de Ejemplo
El script `db:seed` incluye **25 empleados** distribuidos en **8 áreas**:

- **Desarrollo**: 4 empleados
- **Marketing**: 3 empleados
- **Recursos Humanos**: 3 empleados
- **Ventas**: 3 empleados
- **Soporte Técnico**: 3 empleados
- **Finanzas**: 2 empleados
- **Operaciones**: 2 empleados
- **Investigación y Desarrollo**: 2 empleados

## 🎨 Diseño de la Interfaz

### Características del Frontend
- **Responsive Design** - Se adapta a todos los dispositivos
- **Modern UI** - Utiliza Tailwind CSS para un diseño actual
- **Intuitivo** - Navegación clara y fácil de usar
- **Organizado** - Empleados agrupados por área con contadores
- **Accesible** - Cumple estándares de accesibilidad web

### Componentes Principales
1. **Header** - Navegación y branding
2. **AreaOverview** - Resumen y estadísticas por área
3. **EmployeeList** - Lista de empleados con búsqueda y filtros
4. **EmployeeDetail** - Vista detallada de un empleado
5. **Toaster** - Notificaciones del sistema

### Paleta de Colores
- **Primary**: Azul (#3B82F6)
- **Secondary**: Gris (#64748B)
- **Success**: Verde (#22C55E)
- **Warning**: Amarillo (#F59E0B)
- **Error**: Rojo (#EF4444)

## 📝 Scripts Disponibles

### Root (Monorepo)
```bash
npm run dev              # Ejecutar backend y frontend
npm run dev:backend      # Solo backend
npm run dev:frontend     # Solo frontend
npm run build            # Construir frontend
npm run install:all      # Instalar todas las dependencias
npm run db:seed          # Poblar base de datos
npm start                # Ejecutar backend en producción
```

### Backend
```bash
npm run dev              # Desarrollo con nodemon
npm run build            # Compilar TypeScript
npm run start            # Producción
npm run db:seed          # Poblar base de datos
npm run db:clear         # Limpiar base de datos
```

### Frontend
```bash
npm run dev              # Desarrollo con Vite
npm run build            # Construir para producción
npm run preview          # Vista previa de producción
npm run lint             # Linting con ESLint
```

## 🔒 Seguridad

### Middleware de Seguridad
- **Helmet** - Headers de seguridad HTTP
- **CORS** - Control de acceso cross-origin
- **Rate Limiting** - Protección contra spam
- **Input Validation** - Validación de datos con Joi

### Configuración de CORS
```typescript
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

### Rate Limiting
- **Ventana**: 15 minutos
- **Máximo**: 100 requests por IP
- **Headers**: Incluye información de límites

## 🚀 Despliegue

### Producción
1. **Construir frontend:**
   ```bash
   npm run build:frontend
   ```

2. **Configurar variables de entorno:**
   ```bash
   NODE_ENV=production
   MONGODB_URI=mongodb://tu-servidor:27017/employee-management
   ```

3. **Ejecutar backend:**
   ```bash
   npm start
   ```

### Docker (Opcional)
```dockerfile
# Dockerfile para el backend
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 5000
CMD ["npm", "start"]
```

## 🧪 Testing

### Backend
- **Validación de esquemas** con Joi
- **Manejo de errores** robusto
- **Logging** detallado para debugging

### Frontend
- **TypeScript** para type safety
- **React Query** para gestión de estado del servidor
- **Error boundaries** para manejo de errores

## 📊 Monitoreo y Logs

### Logging
- **Morgan** para requests HTTP
- **Console** para errores y eventos importantes
- **Timestamps** en todas las respuestas

### Health Check
```http
GET /health
```
**Respuesta:**
```json
{
  "success": true,
  "message": "API funcionando correctamente",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "environment": "development",
  "uptime": 3600.123
}
```

## 🤝 Contribución

1. **Fork** el proyecto
2. **Crea una rama** para tu feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. **Push** a la rama (`git push origin feature/AmazingFeature`)
5. **Abre un Pull Request**

### Estándares de Código
- **TypeScript** estricto
- **ESLint** para linting
- **Prettier** para formateo
- **Conventional Commits** para mensajes

## 🐛 Troubleshooting

### Problemas Comunes

#### MongoDB no conecta
```bash
# Verificar que MongoDB esté ejecutándose
mongod --version
# Verificar conexión
mongo --eval "db.runCommand('ping')"
```

#### Puerto ocupado
```bash
# Cambiar puerto en .env
PORT=5001
# O matar proceso
lsof -ti:5000 | xargs kill -9
```

#### Dependencias no instaladas
```bash
# Limpiar e instalar
rm -rf node_modules package-lock.json
npm run install:all
```

## 📄 Licencia

Este proyecto está bajo la **Licencia MIT** - ver el archivo [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Autor

**Diego Sani** - Desarrollador Full Stack
 
## 🙏 Agradecimientos

- **MongoDB** por la base de datos
- **Express.js** por el framework web
- **React** por la biblioteca de UI
- **Tailwind CSS** por el framework CSS
- **Vite** por las herramientas de build

---


**¿Necesitas ayuda?** Revisa la documentación o abre un issue en el repositorio. 