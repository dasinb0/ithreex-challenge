import { Router } from 'express';
import { EmployeeController } from '../controllers/employeeController';
import { validateEmployee } from '../middleware/validation';

const router = Router();

// Rutas principales
router.get('/', EmployeeController.getAllEmployees);
router.get('/search', EmployeeController.searchEmployees);
router.get('/statistics', EmployeeController.getAreaStatistics);
router.get('/area/:area', EmployeeController.getEmployeesByArea);
router.get('/:id', EmployeeController.getEmployeeById);

// Rutas de administración (con validación)
router.post('/', validateEmployee, EmployeeController.createEmployee);
router.put('/:id', validateEmployee, EmployeeController.updateEmployee);
router.delete('/:id', EmployeeController.deleteEmployee);

export default router; 