import { Request, Response } from 'express';
import { Employee, IEmployee } from '../models/Employee';

export class EmployeeController {
  /**
   * Obtener todos los empleados
   */
  static async getAllEmployees(req: Request, res: Response): Promise<void> {
    try {
      const employees = await Employee.find({ isActive: true })
        .sort({ fullName: 1 })
        .select('-__v');

      res.status(200).json({
        success: true,
        count: employees.length,
        data: employees
      });
    } catch (error) {
      console.error('Error al obtener empleados:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env['NODE_ENV'] === 'development' ? (error as Error).message : undefined
      });
    }
  }

  /**
   * Obtener empleado por ID
   */
  static async getEmployeeById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      const employee = await Employee.findById(id).select('-__v');
      
      if (!employee) {
        res.status(404).json({
          success: false,
          message: 'Empleado no encontrado'
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: employee
      });
    } catch (error) {
      console.error('Error al obtener empleado:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env['NODE_ENV'] === 'development' ? (error as Error).message : undefined
      });
    }
  }

  /**
   * Obtener empleados por área
   */
  static async getEmployeesByArea(req: Request, res: Response): Promise<void> {
    try {
      const { area } = req.params;
      
      const employees = await Employee.find({ 
        area: area,
        isActive: true 
      })
        .sort({ fullName: 1 })
        .select('-__v');

      res.status(200).json({
        success: true,
        area: area,
        count: employees.length,
        data: employees
      });
    } catch (error) {
      console.error('Error al obtener empleados por área:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env['NODE_ENV'] === 'development' ? (error as Error).message : undefined
      });
    }
  }

  /**
   * Obtener estadísticas por área
   */
  static async getAreaStatistics(req: Request, res: Response): Promise<void> {
    try {
      const stats = await Employee.aggregate([
        { $match: { isActive: true } },
        {
          $group: {
            _id: '$area',
            count: { $sum: 1 },
            averageAge: { $avg: '$age' },
            averageSeniority: { $avg: '$seniority' },
            averageSalary: { $avg: '$salary' }
          }
        },
        {
          $project: {
            area: '$_id',
            count: 1,
            averageAge: { $round: ['$averageAge', 1] },
            averageSeniority: { $round: ['$averageSeniority', 1] },
            averageSalary: { $round: ['$averageSalary', 2] }
          }
        },
        { $sort: { area: 1 } }
      ]);

      res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error) {
      console.error('Error al obtener estadísticas:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env['NODE_ENV'] === 'development' ? (error as Error).message : undefined
      });
    }
  }

  /**
   * Crear nuevo empleado
   */
  static async createEmployee(req: Request, res: Response): Promise<void> {
    try {
      const employeeData: Partial<IEmployee> = req.body;
      
      const employee = new Employee(employeeData);
      await employee.save();

      res.status(201).json({
        success: true,
        message: 'Empleado creado exitosamente',
        data: employee
      });
    } catch (error: any) {
      console.error('Error al crear empleado:', error);
      
      if (error.name === 'ValidationError') {
        res.status(400).json({
          success: false,
          message: 'Datos de validación incorrectos',
          errors: Object.values(error.errors).map((err: any) => err.message)
        });
        return;
      }

      if (error.code === 11000) {
        res.status(400).json({
          success: false,
          message: 'El email ya existe en la base de datos'
        });
        return;
      }

      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env['NODE_ENV'] === 'development' ? error.message : undefined
      });
    }
  }

  /**
   * Actualizar empleado
   */
  static async updateEmployee(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const employee = await Employee.findByIdAndUpdate(
        id,
        updateData,
        { 
          new: true, 
          runValidators: true,
          select: '-__v'
        }
      );

      if (!employee) {
        res.status(404).json({
          success: false,
          message: 'Empleado no encontrado'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Empleado actualizado exitosamente',
        data: employee
      });
    } catch (error: any) {
      console.error('Error al actualizar empleado:', error);
      
      if (error.name === 'ValidationError') {
        res.status(400).json({
          success: false,
          message: 'Datos de validación incorrectos',
          errors: Object.values(error.errors).map((err: any) => err.message)
        });
        return;
      }

      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env['NODE_ENV'] === 'development' ? error.message : undefined
      });
    }
  }

  /**
   * Eliminar empleado (soft delete)
   */
  static async deleteEmployee(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      const employee = await Employee.findByIdAndUpdate(
        id,
        { isActive: false },
        { new: true, select: '-__v' }
      );

      if (!employee) {
        res.status(404).json({
          success: false,
          message: 'Empleado no encontrado'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Empleado eliminado exitosamente',
        data: employee
      });
    } catch (error) {
      console.error('Error al eliminar empleado:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env['NODE_ENV'] === 'development' ? (error as Error).message : undefined
      });
    }
  }

  /**
   * Buscar empleados
   */
  static async searchEmployees(req: Request, res: Response): Promise<void> {
    try {
      const { q, area, minAge, maxAge, minSeniority, maxSeniority } = req.query;
      
      const filter: any = { isActive: true };

      // Búsqueda por texto
      if (q) {
        filter.$or = [
          { fullName: { $regex: q as string, $options: 'i' } },
          { position: { $regex: q as string, $options: 'i' } },
          { email: { $regex: q as string, $options: 'i' } }
        ];
      }

      // Filtro por área
      if (area) {
        filter.area = area;
      }

      // Filtro por edad
      if (minAge || maxAge) {
        filter.age = {};
        if (minAge) filter.age.$gte = Number(minAge);
        if (maxAge) filter.age.$lte = Number(maxAge);
      }

      // Filtro por antigüedad
      if (minSeniority || maxSeniority) {
        filter.seniority = {};
        if (minSeniority) filter.seniority.$gte = Number(minSeniority);
        if (maxSeniority) filter.seniority.$lte = Number(maxSeniority);
      }

      const employees = await Employee.find(filter)
        .sort({ fullName: 1 })
        .select('-__v');

      res.status(200).json({
        success: true,
        count: employees.length,
        filters: { q, area, minAge, maxAge, minSeniority, maxSeniority },
        data: employees
      });
    } catch (error) {
      console.error('Error al buscar empleados:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env['NODE_ENV'] === 'development' ? (error as Error).message : undefined
      });
    }
  }
} 