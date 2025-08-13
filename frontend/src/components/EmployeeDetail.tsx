import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Calendar, 
  DollarSign, 
  MapPin, 
  Clock, 
  User,
  Edit,
  Trash2
} from 'lucide-react';
import { employeeApi, getAreaColor, getAreaIcon, formatSalary, formatDate, formatPhone } from '../services/api';
import { Employee } from '../types/employee';

const EmployeeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: employeeData, isLoading, error } = useQuery({
    queryKey: ['employee', id],
    queryFn: () => employeeApi.getEmployeeById(id!),
    enabled: !!id,
  });

  const employee = employeeData?.data;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-xl mb-4">❌ Empleado no encontrado</div>
        <p className="text-gray-600 mb-6">
          El empleado que buscas no existe o ha sido eliminado.
        </p>
        <div className="space-x-4">
          <button 
            onClick={() => navigate(-1)} 
            className="btn btn-outline"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver
          </button>
          <Link to="/employees" className="btn btn-primary">
            Ver Todos los Empleados
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header con navegación */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-outline btn-sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{employee.fullName}</h1>
            <p className="text-gray-600">{employee.position}</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button className="btn btn-outline btn-sm">
            <Edit className="w-4 h-4 mr-2" />
            Editar
          </button>
          <button className="btn btn-outline btn-sm text-red-600 hover:text-red-700 hover:bg-red-50">
            <Trash2 className="w-4 h-4 mr-2" />
            Eliminar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Información principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tarjeta de información personal */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title flex items-center">
                <User className="w-5 h-5 mr-2" />
                Información Personal
              </h2>
            </div>
            <div className="card-content">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre Completo
                  </label>
                  <p className="text-gray-900 font-medium">{employee.fullName}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Edad
                  </label>
                  <p className="text-gray-900">{employee.age} años</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <a 
                      href={`mailto:${employee.email}`}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      {employee.email}
                    </a>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono
                  </label>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <a 
                      href={`tel:${employee.phone}`}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      {formatPhone(employee.phone)}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tarjeta de información laboral */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Información Laboral
              </h2>
            </div>
            <div className="card-content">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Puesto
                  </label>
                  <p className="text-gray-900 font-medium">{employee.position}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Área
                  </label>
                  <span className={`badge ${getAreaColor(employee.area)} text-base px-3 py-1`}>
                    {getAreaIcon(employee.area)} {employee.area}
                  </span>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Salario
                  </label>
                  <p className="text-gray-900 font-medium text-lg">
                    {formatSalary(employee.salary)}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estado
                  </label>
                  <span className={`badge ${employee.isActive ? 'badge-success' : 'badge-error'}`}>
                    {employee.isActive ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Tarjeta de fechas */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Fechas Importantes
              </h2>
            </div>
            <div className="card-content">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha de Inicio
                  </label>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <p className="text-gray-900">{formatDate(employee.startDate)}</p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Antigüedad
                  </label>
                  <p className="text-gray-900 font-medium">{employee.seniority} años</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha de Creación
                  </label>
                  <p className="text-gray-900">{formatDate(employee.createdAt)}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Última Actualización
                  </label>
                  <p className="text-gray-900">{formatDate(employee.updatedAt)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar con estadísticas */}
        <div className="space-y-6">
          {/* Tarjeta de estadísticas */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Estadísticas</h3>
            </div>
            <div className="card-content space-y-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{employee.age}</div>
                <div className="text-sm text-blue-600">Años de Edad</div>
              </div>
              
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{employee.seniority}</div>
                <div className="text-sm text-green-600">Años de Antigüedad</div>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {formatSalary(employee.salary)}
                </div>
                <div className="text-sm text-purple-600">Salario Anual</div>
              </div>
            </div>
          </div>

          {/* Tarjeta de acciones rápidas */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Acciones Rápidas</h3>
            </div>
            <div className="card-content space-y-3">
              <Link
                to={`/area/${encodeURIComponent(employee.area)}`}
                className="btn btn-outline btn-sm w-full"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Ver Otros de {employee.area}
              </Link>
              
              <Link
                to="/employees"
                className="btn btn-outline btn-sm w-full"
              >
                <User className="w-4 h-4 mr-2" />
                Ver Todos los Empleados
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetail; 