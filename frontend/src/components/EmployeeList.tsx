import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams, Link } from 'react-router-dom';
import { Search, Filter, Users, Mail, Phone, Calendar, DollarSign } from 'lucide-react';
import { employeeApi, getAreaColor, getAreaIcon, formatSalary, formatDate } from '../services/api';
import { Employee, SearchFilters } from '../types/employee';

const EmployeeList: React.FC = () => {
  const { area } = useParams<{ area: string }>();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<SearchFilters>({});
  const [showFilters, setShowFilters] = useState(false);

  const { data: employeesData, isLoading, error } = useQuery({
    queryKey: ['employees', area, searchTerm, filters],
    queryFn: () => {
      if (searchTerm || Object.keys(filters).length > 0) {
        return employeeApi.searchEmployees({ q: searchTerm, ...filters });
      }
      if (area) {
        return employeeApi.getEmployeesByArea(area);
      }
      return employeeApi.getAllEmployees();
    },
    staleTime: 2 * 60 * 1000, // 2 minutos
  });

  const employees = employeesData?.data || [];
  const totalCount = employeesData?.count || 0;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // La búsqueda se ejecuta automáticamente por el useQuery
  };

  const clearFilters = () => {
    setFilters({});
    setSearchTerm('');
  };

  const updateFilter = (key: keyof SearchFilters, value: string | number | undefined) => {
    setFilters(prev => ({
      ...prev,
      [key]: value === '' ? undefined : value
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {area ? `Empleados de ${area}` : 'Todos los Empleados'}
          </h1>
          <p className="text-gray-600 mt-2">
            {totalCount} empleado{totalCount !== 1 ? 's' : ''} encontrado{totalCount !== 1 ? 's' : ''}
          </p>
        </div>
        
        {area && (
          <Link
            to="/employees"
            className="btn btn-outline"
          >
            <Users className="w-4 h-4 mr-2" />
            Ver Todos
          </Link>
        )}
      </div>

      {/* Búsqueda y filtros */}
      <div className="card">
        <div className="card-content">
          <form onSubmit={handleSearch} className="space-y-4">
            {/* Barra de búsqueda */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar por nombre, puesto o email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>

            {/* Botón de filtros */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className="btn btn-outline btn-sm"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filtros {showFilters ? '▼' : '▶'}
              </button>
              
              {(searchTerm || Object.keys(filters).length > 0) && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="btn btn-ghost btn-sm text-red-600 hover:text-red-700"
                >
                  Limpiar Filtros
                </button>
              )}
            </div>

            {/* Panel de filtros */}
            {showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Área
                  </label>
                  <select
                    value={filters.area || ''}
                    onChange={(e) => updateFilter('area', e.target.value || undefined)}
                    className="input"
                  >
                    <option value="">Todas las áreas</option>
                    <option value="Desarrollo">Desarrollo</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Recursos Humanos">Recursos Humanos</option>
                    <option value="Ventas">Ventas</option>
                    <option value="Soporte Técnico">Soporte Técnico</option>
                    <option value="Finanzas">Finanzas</option>
                    <option value="Operaciones">Operaciones</option>
                    <option value="Investigación y Desarrollo">Investigación y Desarrollo</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Edad Mínima
                  </label>
                  <input
                    type="number"
                    min="18"
                    max="100"
                    value={filters.minAge || ''}
                    onChange={(e) => updateFilter('minAge', e.target.value ? Number(e.target.value) : undefined)}
                    className="input"
                    placeholder="18"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Edad Máxima
                  </label>
                  <input
                    type="number"
                    min="18"
                    max="100"
                    value={filters.maxAge || ''}
                    onChange={(e) => updateFilter('maxAge', e.target.value ? Number(e.target.value) : undefined)}
                    className="input"
                    placeholder="100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Antigüedad Mínima
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={filters.minSeniority || ''}
                    onChange={(e) => updateFilter('minSeniority', e.target.value ? Number(e.target.value) : undefined)}
                    className="input"
                    placeholder="0"
                  />
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Lista de empleados */}
      {isLoading ? (
        <div className="flex items-center justify-center min-h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <div className="text-red-500 text-xl mb-4">❌ Error al cargar empleados</div>
          <button 
            onClick={() => window.location.reload()} 
            className="btn btn-primary"
          >
            Reintentar
          </button>
        </div>
      ) : employees.length === 0 ? (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron empleados</h3>
          <p className="text-gray-600 mb-4">
            {searchTerm || Object.keys(filters).length > 0 
              ? 'Intenta ajustar los filtros de búsqueda'
              : 'No hay empleados registrados en el sistema'
            }
          </p>
          {(searchTerm || Object.keys(filters).length > 0) && (
            <button
              onClick={clearFilters}
              className="btn btn-primary"
            >
              Limpiar Filtros
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.map((employee: Employee) => (
            <div key={employee.id} className="card hover:shadow-medium transition-shadow">
              <div className="card-content">
                {/* Header del empleado */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-gray-900 mb-1">
                      {employee.fullName}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">{employee.position}</p>
                    <span className={`badge ${getAreaColor(employee.area)}`}>
                      {getAreaIcon(employee.area)} {employee.area}
                    </span>
                  </div>
                </div>

                {/* Información del empleado */}
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{employee.age} años • {employee.seniority} años de antigüedad</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="truncate">{employee.email}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{employee.phone}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <DollarSign className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="font-medium">{formatSalary(employee.salary)}</span>
                  </div>
                  
                  <div className="text-xs text-gray-500">
                    Ingresó el {formatDate(employee.startDate)}
                  </div>
                </div>

                {/* Acciones */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Link
                    to={`/employees/${employee.id}`}
                    className="btn btn-primary btn-sm w-full"
                  >
                    Ver Detalles
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeList; 