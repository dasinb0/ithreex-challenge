import axios from 'axios';
import { 
  Employee, 
  EmployeeListResponse, 
  EmployeeResponse, 
  AreaStatisticsResponse,
  SearchFilters 
} from '../types/employee';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Crear instancia de axios con configuración base
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Error de respuesta del servidor
      console.error('API Error:', error.response.data);
      return Promise.reject(error.response.data);
    } else if (error.request) {
      // Error de red
      console.error('Network Error:', error.request);
      return Promise.reject({
        success: false,
        message: 'Error de conexión. Verifica tu conexión a internet.'
      });
    } else {
      // Error de configuración
      console.error('Request Error:', error.message);
      return Promise.reject({
        success: false,
        message: 'Error en la configuración de la petición.'
      });
    }
  }
);

export const employeeApi = {
  // Obtener todos los empleados
  getAllEmployees: async (): Promise<EmployeeListResponse> => {
    const response = await api.get('/employees');
    return response.data;
  },

  // Obtener empleado por ID
  getEmployeeById: async (id: string): Promise<EmployeeResponse> => {
    const response = await api.get(`/employees/${id}`);
    return response.data;
  },

  // Obtener empleados por área
  getEmployeesByArea: async (area: string): Promise<EmployeeListResponse> => {
    const response = await api.get(`/employees/area/${encodeURIComponent(area)}`);
    return response.data;
  },

  // Obtener estadísticas por área
  getAreaStatistics: async (): Promise<AreaStatisticsResponse> => {
    const response = await api.get('/employees/statistics');
    return response.data;
  },

  // Buscar empleados con filtros
  searchEmployees: async (filters: SearchFilters): Promise<EmployeeListResponse> => {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    const response = await api.get(`/employees/search?${params.toString()}`);
    return response.data;
  },

  // Crear nuevo empleado
  createEmployee: async (employeeData: Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>): Promise<EmployeeResponse> => {
    const response = await api.post('/employees', employeeData);
    return response.data;
  },

  // Actualizar empleado
  updateEmployee: async (id: string, employeeData: Partial<Employee>): Promise<EmployeeResponse> => {
    const response = await api.put(`/employees/${id}`, employeeData);
    return response.data;
  },

  // Eliminar empleado (soft delete)
  deleteEmployee: async (id: string): Promise<EmployeeResponse> => {
    const response = await api.delete(`/employees/${id}`);
    return response.data;
  }
};

// Función para formatear fechas
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Función para formatear salarios
export const formatSalary = (salary: number): string => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(salary);
};

// Función para formatear teléfonos
export const formatPhone = (phone: string): string => {
  // Eliminar caracteres no numéricos
  const cleaned = phone.replace(/\D/g, '');
  
  // Formatear según el país (España por defecto)
  if (cleaned.startsWith('34')) {
    return `+34 ${cleaned.slice(2, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
  }
  
  return phone;
};

// Función para obtener el color del área
export const getAreaColor = (area: string): string => {
  const areaColors: Record<string, string> = {
    'Desarrollo': 'area-development',
    'Marketing': 'area-marketing',
    'Recursos Humanos': 'area-hr',
    'Ventas': 'area-sales',
    'Soporte Técnico': 'area-support',
    'Finanzas': 'area-finance',
    'Operaciones': 'area-operations',
    'Investigación y Desarrollo': 'area-rd'
  };
  
  return areaColors[area] || 'badge-secondary';
};

// Función para obtener el icono del área
export const getAreaIcon = (area: string): string => {
  const areaIcons: Record<string, string> = {
    'Desarrollo': '💻',
    'Marketing': '📢',
    'Recursos Humanos': '👥',
    'Ventas': '💰',
    'Soporte Técnico': '🔧',
    'Finanzas': '📊',
    'Operaciones': '⚙️',
    'Investigación y Desarrollo': '🔬'
  };
  
  return areaIcons[area] || '👤';
};

export default api; 