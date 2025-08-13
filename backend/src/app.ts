import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

import { connectDatabase } from './config/database';
import employeeRoutes from './routes/employeeRoutes';

// Extender la interfaz Request para incluir timestamp
declare global {
  namespace Express {
    interface Request {
      timestamp?: string;
    }
  }
}

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env['PORT'] || 5000;

// Conectar a la base de datos
connectDatabase();

// Middleware de seguridad
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// Configuración de CORS
app.use(cors({
  origin: process.env['CORS_ORIGIN'] || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env['RATE_LIMIT_WINDOW_MS'] || '900000'), // 15 minutos
  max: parseInt(process.env['RATE_LIMIT_MAX_REQUESTS'] || '100'), // máximo 100 requests por ventana
  message: {
    success: false,
    message: 'Demasiadas solicitudes desde esta IP, inténtalo de nuevo más tarde'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// Middleware de logging
if (process.env['NODE_ENV'] === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Middleware para parsear JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Middleware de timestamp
app.use((req, res, next) => {
  req.timestamp = new Date().toISOString();
  next();
});

// Rutas de la API
app.use('/api/employees', employeeRoutes);

// Ruta de salud
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API funcionando correctamente',
    timestamp: req.timestamp,
    environment: process.env['NODE_ENV'] || 'development',
    uptime: process.uptime()
  });
});

// Ruta raíz
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API de Gestión de Empleados',
    version: '1.0.0',
    documentation: '/api/employees',
    health: '/health'
  });
});

// Middleware de manejo de errores 404
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Ruta ${req.originalUrl} no encontrada`,
    timestamp: req.timestamp
  });
});

// Middleware de manejo de errores global
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction): void => {
  console.error('Error no manejado:', error);

  // Error de validación de Mongoose
  if (error.name === 'ValidationError') {
    const errors = Object.values(error.errors).map((err: any) => err.message);
    res.status(400).json({
      success: false,
      message: 'Error de validación',
      errors: errors
    });
    return;
  }

  // Error de duplicado de Mongoose
  if (error.code === 11000) {
    res.status(400).json({
      success: false,
      message: 'Datos duplicados',
      field: Object.keys(error.keyPattern)[0]
    });
    return;
  }

  // Error de cast de Mongoose
  if (error.name === 'CastError') {
    res.status(400).json({
      success: false,
      message: 'ID inválido'
    });
    return;
  }

  // Error por defecto
  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Error interno del servidor',
    ...(process.env['NODE_ENV'] === 'development' && { stack: error.stack })
  });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en el puerto ${PORT}`);
  console.log(`🌍 Ambiente: ${process.env['NODE_ENV'] || 'development'}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`📚 API docs: http://localhost:${PORT}/api/employees`);
});

// Manejo de señales de terminación
process.on('SIGTERM', () => {
  console.log('🛑 Señal SIGTERM recibida, cerrando servidor...');
  process.exit(0);
});

process.on('unhandledRejection', (reason) => {
  console.error('❌ Promesa rechazada no manejada:', reason);
  process.exit(1);
});

process.on('uncaughtException', (error) => {
  console.error('❌ Excepción no capturada:', error);
  process.exit(1);
});

export default app; 