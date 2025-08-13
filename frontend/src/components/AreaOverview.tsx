import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Users, TrendingUp, Calendar, DollarSign, ArrowRight } from 'lucide-react';
import { employeeApi, getAreaColor, getAreaIcon } from '../services/api';
import { EmployeeArea } from '../types/employee';

const AreaOverview: React.FC = () => {
  const { data: statsData, isLoading, error } = useQuery({
    queryKey: ['areaStatistics'],
    queryFn: employeeApi.getAreaStatistics,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-xl mb-4">❌ Error al cargar estadísticas</div>
        <button 
          onClick={() => window.location.reload()} 
          className="btn btn-primary"
        >
          Reintentar
        </button>
      </div>
    );
  }

  const stats = statsData?.data || [];

  const totalEmployees = stats.reduce((sum, area) => sum + area.count, 0);
  const averageAge = stats.reduce((sum, area) => sum + (area.averageAge * area.count), 0) / totalEmployees;
  const averageSalary = stats.reduce((sum, area) => sum + (area.averageSalary * area.count), 0) / totalEmployees;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Resumen de Empleados
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Visión general de la distribución de empleados por áreas de trabajo
        </p>
      </div>

      {/* Estadísticas generales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="card-content text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{totalEmployees}</h3>
            <p className="text-gray-600">Total de Empleados</p>
          </div>
        </div>

        <div className="card">
          <div className="card-content text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{averageAge.toFixed(1)}</h3>
            <p className="text-gray-600">Edad Promedio</p>
          </div>
        </div>

        <div className="card">
          <div className="card-content text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              €{averageSalary.toFixed(0)}
            </h3>
            <p className="text-gray-600">Salario Promedio</p>
          </div>
        </div>
      </div>

      {/* Áreas de trabajo */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Áreas de Trabajo</h2>
          <p className="card-description">
            Distribución de empleados por departamento
          </p>
        </div>
        
        <div className="card-content">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats.map((area: EmployeeArea) => (
              <div 
                key={area.area}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{getAreaIcon(area.area)}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900">{area.area}</h3>
                      <span className={`badge ${getAreaColor(area.area)}`}>
                        {area.count} empleados
                      </span>
                    </div>
                  </div>
                  <Link
                    to={`/area/${encodeURIComponent(area.area)}`}
                    className="text-primary-600 hover:text-primary-700 transition-colors"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      Empleados
                    </span>
                    <span className="font-medium">{area.count}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Edad Promedio
                    </span>
                    <span className="font-medium">{area.averageAge.toFixed(1)} años</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      Antigüedad Promedio
                    </span>
                    <span className="font-medium">{area.averageSeniority.toFixed(1)} años</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center">
                      <DollarSign className="w-4 h-4 mr-2" />
                      Salario Promedio
                    </span>
                    <span className="font-medium">€{area.averageSalary.toFixed(0)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Acciones rápidas */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Acciones Rápidas</h2>
          <p className="card-description">
            Accede rápidamente a las funcionalidades principales
          </p>
        </div>
        
        <div className="card-content">
          <div className="flex flex-wrap gap-4">
            <Link
              to="/employees"
              className="btn btn-primary btn-lg"
            >
              <Users className="w-5 h-5 mr-2" />
              Ver Todos los Empleados
            </Link>
            
            <Link
              to="/employees"
              className="btn btn-outline btn-lg"
            >
              <TrendingUp className="w-5 h-5 mr-2" />
              Explorar Estadísticas
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AreaOverview; 