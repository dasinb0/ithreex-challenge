import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Employee } from '../src/models/Employee';

// Cargar variables de entorno
dotenv.config();

const MONGODB_URI = process.env['MONGODB_URI'] || 'mongodb://localhost:27017/employee-management';

// Datos de ejemplo de empleados
const sampleEmployees = [
  // Desarrollo
  {
    fullName: 'Ana García López',
    age: 28,
    area: 'Desarrollo',
    seniority: 5,
    phone: '+34612345678',
    email: 'ana.garcia@empresa.com',
    position: 'Desarrolladora Full Stack Senior',
    salary: 45000,
    startDate: new Date('2019-03-15')
  },
  {
    fullName: 'Carlos Rodríguez Martín',
    age: 32,
    area: 'Desarrollo',
    seniority: 8,
    phone: '+34623456789',
    email: 'carlos.rodriguez@empresa.com',
    position: 'Desarrollador Backend Lead',
    salary: 55000,
    startDate: new Date('2016-06-20')
  },
  {
    fullName: 'Laura Fernández Jiménez',
    age: 25,
    area: 'Desarrollo',
    seniority: 2,
    phone: '+34634567890',
    email: 'laura.fernandez@empresa.com',
    position: 'Desarrolladora Frontend Junior',
    salary: 32000,
    startDate: new Date('2022-01-10')
  },
  {
    fullName: 'Miguel Sánchez Ruiz',
    age: 35,
    area: 'Desarrollo',
    seniority: 10,
    phone: '+34645678901',
    email: 'miguel.sanchez@empresa.com',
    position: 'Arquitecto de Software',
    salary: 65000,
    startDate: new Date('2014-09-01')
  },

  // Marketing
  {
    fullName: 'Sofía Torres Vega',
    age: 29,
    area: 'Marketing',
    seniority: 6,
    phone: '+34656789012',
    email: 'sofia.torres@empresa.com',
    position: 'Marketing Digital Manager',
    salary: 42000,
    startDate: new Date('2018-04-12')
  },
  {
    fullName: 'David Moreno Castro',
    age: 27,
    area: 'Marketing',
    seniority: 3,
    phone: '+34667890123',
    email: 'david.moreno@empresa.com',
    position: 'Especialista en Redes Sociales',
    salary: 35000,
    startDate: new Date('2021-02-28')
  },
  {
    fullName: 'Elena Ruiz Díaz',
    age: 31,
    area: 'Marketing',
    seniority: 7,
    phone: '+34678901234',
    email: 'elena.ruiz@empresa.com',
    position: 'Directora de Marketing',
    salary: 58000,
    startDate: new Date('2017-01-15')
  },

  // Recursos Humanos
  {
    fullName: 'Javier López Hernández',
    age: 34,
    area: 'Recursos Humanos',
    seniority: 9,
    phone: '+34689012345',
    email: 'javier.lopez@empresa.com',
    position: 'Director de Recursos Humanos',
    salary: 52000,
    startDate: new Date('2015-03-10')
  },
  {
    fullName: 'Carmen Vega Morales',
    age: 26,
    area: 'Recursos Humanos',
    seniority: 2,
    phone: '+34690123456',
    email: 'carmen.vega@empresa.com',
    position: 'Técnica de Selección',
    salary: 30000,
    startDate: new Date('2022-05-20')
  },
  {
    fullName: 'Roberto Jiménez Silva',
    age: 30,
    area: 'Recursos Humanos',
    seniority: 5,
    phone: '+34701234567',
    email: 'roberto.jimenez@empresa.com',
    position: 'Especialista en Formación',
    salary: 38000,
    startDate: new Date('2019-08-05')
  },

  // Ventas
  {
    fullName: 'Isabel Castro Romero',
    age: 33,
    area: 'Ventas',
    seniority: 8,
    phone: '+34712345678',
    email: 'isabel.castro@empresa.com',
    position: 'Directora de Ventas',
    salary: 48000,
    startDate: new Date('2016-02-14')
  },
  {
    fullName: 'Francisco Morales Gutiérrez',
    age: 28,
    area: 'Ventas',
    seniority: 4,
    phone: '+34723456789',
    email: 'francisco.morales@empresa.com',
    position: 'Ejecutivo de Ventas Senior',
    salary: 40000,
    startDate: new Date('2020-01-08')
  },
  {
    fullName: 'Patricia Silva Mendoza',
    age: 25,
    area: 'Ventas',
    seniority: 1,
    phone: '+34734567890',
    email: 'patricia.silva@empresa.com',
    position: 'Ejecutiva de Ventas Junior',
    salary: 28000,
    startDate: new Date('2023-03-01')
  },

  // Soporte Técnico
  {
    fullName: 'Alberto Romero Herrera',
    age: 29,
    area: 'Soporte Técnico',
    seniority: 6,
    phone: '+34745678901',
    email: 'alberto.romero@empresa.com',
    position: 'Técnico de Soporte Senior',
    salary: 36000,
    startDate: new Date('2018-07-22')
  },
  {
    fullName: 'Natalia Herrera Flores',
    age: 24,
    area: 'Soporte Técnico',
    seniority: 1,
    phone: '+34756789012',
    email: 'natalia.herrera@empresa.com',
    position: 'Técnica de Soporte Junior',
    salary: 26000,
    startDate: new Date('2023-01-15')
  },
  {
    fullName: 'Diego Flores Ortiz',
    age: 31,
    area: 'Soporte Técnico',
    seniority: 7,
    phone: '+34767890123',
    email: 'diego.flores@empresa.com',
    position: 'Supervisor de Soporte Técnico',
    salary: 42000,
    startDate: new Date('2017-11-30')
  },

  // Finanzas
  {
    fullName: 'María Ortiz Cruz',
    age: 36,
    area: 'Finanzas',
    seniority: 12,
    phone: '+34778901234',
    email: 'maria.ortiz@empresa.com',
    position: 'Directora Financiera',
    salary: 62000,
    startDate: new Date('2012-04-01')
  },
  {
    fullName: 'Antonio Cruz Vega',
    age: 29,
    area: 'Finanzas',
    seniority: 4,
    phone: '+34789012345',
    email: 'antonio.cruz@empresa.com',
    position: 'Contador Senior',
    salary: 38000,
    startDate: new Date('2020-06-15')
  },

  // Operaciones
  {
    fullName: 'Lucía Vega Mendoza',
    age: 27,
    area: 'Operaciones',
    seniority: 3,
    phone: '+34790123456',
    email: 'lucia.vega@empresa.com',
    position: 'Coordinadora de Operaciones',
    salary: 35000,
    startDate: new Date('2021-04-10')
  },
  {
    fullName: 'Héctor Mendoza Silva',
    age: 33,
    area: 'Operaciones',
    seniority: 8,
    phone: '+34801234567',
    email: 'hector.mendoza@empresa.com',
    position: 'Director de Operaciones',
    salary: 54000,
    startDate: new Date('2016-08-20')
  },

  // Investigación y Desarrollo
  {
    fullName: 'Adriana Silva Torres',
    age: 30,
    area: 'Investigación y Desarrollo',
    seniority: 6,
    phone: '+34812345678',
    email: 'adriana.silva@empresa.com',
    position: 'Investigadora Senior',
    salary: 46000,
    startDate: new Date('2018-09-05')
  },
  {
    fullName: 'Ricardo Torres García',
    age: 35,
    area: 'Investigación y Desarrollo',
    seniority: 10,
    phone: '+34823456789',
    email: 'ricardo.torres@empresa.com',
    position: 'Director de I+D',
    salary: 68000,
    startDate: new Date('2014-01-15')
  }
];

const seedDatabase = async (): Promise<void> => {
  try {
    // Conectar a MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    // Limpiar la colección existente
    await Employee.deleteMany({});
    console.log('🗑️  Colección de empleados limpiada');

    // Insertar empleados de ejemplo
    const result = await Employee.insertMany(sampleEmployees);
    console.log(`✅ ${result.length} empleados insertados exitosamente`);

    // Mostrar estadísticas por área
    const stats = await Employee.aggregate([
      {
        $group: {
          _id: '$area',
          count: { $sum: 1 },
          averageAge: { $avg: '$age' },
          averageSalary: { $avg: '$salary' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    console.log('\n📊 Estadísticas por área:');
    stats.forEach((stat: any) => {
      console.log(`  ${stat._id}: ${stat.count} empleados, edad promedio: ${stat.averageAge.toFixed(1)}, salario promedio: €${stat.averageSalary.toFixed(0)}`);
    });

    console.log('\n🎉 Base de datos poblada exitosamente!');
    console.log(`📱 Total de empleados: ${result.length}`);
    console.log(`🌐 Áreas cubiertas: ${stats.length}`);

  } catch (error) {
    console.error('❌ Error al poblar la base de datos:', error);
    process.exit(1);
  } finally {
    // Cerrar conexión
    await mongoose.connection.close();
    console.log('🔌 Conexión a MongoDB cerrada');
    process.exit(0);
  }
};

// Ejecutar el script
if (require.main === module) {
  seedDatabase();
} 