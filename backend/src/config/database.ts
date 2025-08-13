import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env['MONGODB_URI'] || 'mongodb://localhost:27017/employee-management';

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Base de datos MongoDB conectada exitosamente');
    
    // Configuraciones adicionales de Mongoose
    mongoose.set('debug', process.env['NODE_ENV'] === 'development');
    
    // Manejo de eventos de conexión
    mongoose.connection.on('error', (error) => {
      console.error('❌ Error de conexión a MongoDB:', error);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  Conexión a MongoDB desconectada');
    });

    // Manejo de señales de terminación
    process.on('SIGINT', async () => {
      try {
        await mongoose.connection.close();
        console.log('🔌 Conexión a MongoDB cerrada por terminación de la aplicación');
        process.exit(0);
      } catch (error) {
        console.error('❌ Error al cerrar conexión a MongoDB:', error);
        process.exit(1);
      }
    });

  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error);
    process.exit(1);
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connection.close();
    console.log('🔌 Conexión a MongoDB cerrada exitosamente');
  } catch (error) {
    console.error('❌ Error al cerrar conexión a MongoDB:', error);
  }
};

export const getDatabaseStatus = (): string => {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };
  
  return states[mongoose.connection.readyState as keyof typeof states] || 'unknown';
}; 