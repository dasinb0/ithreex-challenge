export interface Employee {
  id: string;
  fullName: string;
  age: number;
  area: string;
  seniority: number;
  phone: string;
  email: string;
  position: string;
  salary: number;
  startDate: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeArea {
  area: string;
  count: number;
  averageAge: number;
  averageSeniority: number;
  averageSalary: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  count?: number;
  errors?: string[];
}

export interface EmployeeListResponse extends ApiResponse<Employee[]> {
  count: number;
}

export interface EmployeeResponse extends ApiResponse<Employee> {}

export interface AreaStatisticsResponse extends ApiResponse<EmployeeArea[]> {}

export interface SearchFilters {
  q?: string;
  area?: string;
  minAge?: number;
  maxAge?: number;
  minSeniority?: number;
  maxSeniority?: number;
}

export type AreaType = 
  | 'Desarrollo'
  | 'Marketing'
  | 'Recursos Humanos'
  | 'Ventas'
  | 'Soporte Técnico'
  | 'Finanzas'
  | 'Operaciones'
  | 'Investigación y Desarrollo';

export const AREA_COLORS: Record<AreaType, string> = {
  'Desarrollo': 'area-development',
  'Marketing': 'area-marketing',
  'Recursos Humanos': 'area-hr',
  'Ventas': 'area-sales',
  'Soporte Técnico': 'area-support',
  'Finanzas': 'area-finance',
  'Operaciones': 'area-operations',
  'Investigación y Desarrollo': 'area-rd'
};

export const AREA_ICONS: Record<AreaType, string> = {
  'Desarrollo': '💻',
  'Marketing': '📢',
  'Recursos Humanos': '👥',
  'Ventas': '💰',
  'Soporte Técnico': '🔧',
  'Finanzas': '📊',
  'Operaciones': '⚙️',
  'Investigación y Desarrollo': '🔬'
}; 