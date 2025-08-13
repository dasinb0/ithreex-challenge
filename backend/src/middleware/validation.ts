import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

// Esquema de validación para empleados
const employeeSchema = Joi.object({
  fullName: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.min': 'El nombre debe tener al menos 2 caracteres',
      'string.max': 'El nombre no puede exceder 100 caracteres',
      'any.required': 'El nombre completo es obligatorio'
    }),

  age: Joi.number()
    .integer()
    .min(18)
    .max(100)
    .required()
    .messages({
      'number.base': 'La edad debe ser un número',
      'number.integer': 'La edad debe ser un número entero',
      'number.min': 'La edad mínima es 18 años',
      'number.max': 'La edad máxima es 100 años',
      'any.required': 'La edad es obligatoria'
    }),

  area: Joi.string()
    .valid(
      'Desarrollo',
      'Marketing',
      'Recursos Humanos',
      'Ventas',
      'Soporte Técnico',
      'Finanzas',
      'Operaciones',
      'Investigación y Desarrollo'
    )
    .required()
    .messages({
      'any.only': 'El área debe ser una de las opciones válidas',
      'any.required': 'El área es obligatoria'
    }),

  seniority: Joi.number()
    .integer()
    .min(0)
    .max(50)
    .required()
    .messages({
      'number.base': 'La antigüedad debe ser un número',
      'number.integer': 'La antigüedad debe ser un número entero',
      'number.min': 'La antigüedad no puede ser negativa',
      'number.max': 'La antigüedad máxima es 50 años',
      'any.required': 'La antigüedad es obligatoria'
    }),

  phone: Joi.string()
    .pattern(/^[\+]?[1-9][\d]{0,15}$/)
    .required()
    .messages({
      'string.pattern.base': 'El teléfono debe tener un formato válido',
      'any.required': 'El teléfono es obligatorio'
    }),

  email: Joi.string()
    .email()
    .lowercase()
    .required()
    .messages({
      'string.email': 'El email debe tener un formato válido',
      'any.required': 'El email es obligatorio'
    }),

  position: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.min': 'El puesto debe tener al menos 2 caracteres',
      'string.max': 'El puesto no puede exceder 100 caracteres',
      'any.required': 'El puesto es obligatorio'
    }),

  salary: Joi.number()
    .min(0)
    .required()
    .messages({
      'number.base': 'El salario debe ser un número',
      'number.min': 'El salario no puede ser negativo',
      'any.required': 'El salario es obligatorio'
    }),

  startDate: Joi.date()
    .max('now')
    .optional()
    .messages({
      'date.max': 'La fecha de inicio no puede ser futura'
    }),

  isActive: Joi.boolean()
    .optional()
    .default(true)
});

// Esquema de validación para actualizaciones (campos opcionales)
const employeeUpdateSchema = Joi.object({
  fullName: Joi.string()
    .min(2)
    .max(100)
    .optional()
    .messages({
      'string.min': 'El nombre debe tener al menos 2 caracteres',
      'string.max': 'El nombre no puede exceder 100 caracteres'
    }),

  age: Joi.number()
    .integer()
    .min(18)
    .max(100)
    .optional()
    .messages({
      'number.base': 'La edad debe ser un número',
      'number.integer': 'La edad debe ser un número entero',
      'number.min': 'La edad mínima es 18 años',
      'number.max': 'La edad máxima es 100 años'
    }),

  area: Joi.string()
    .valid(
      'Desarrollo',
      'Marketing',
      'Recursos Humanos',
      'Ventas',
      'Soporte Técnico',
      'Finanzas',
      'Operaciones',
      'Investigación y Desarrollo'
    )
    .optional()
    .messages({
      'any.only': 'El área debe ser una de las opciones válidas'
    }),

  seniority: Joi.number()
    .integer()
    .min(0)
    .max(50)
    .optional()
    .messages({
      'number.base': 'La antigüedad debe ser un número',
      'number.integer': 'La antigüedad debe ser un número entero',
      'number.min': 'La antigüedad no puede ser negativa',
      'number.max': 'La antigüedad máxima es 50 años'
    }),

  phone: Joi.string()
    .pattern(/^[\+]?[1-9][\d]{0,15}$/)
    .optional()
    .messages({
      'string.pattern.base': 'El teléfono debe tener un formato válido'
    }),

  email: Joi.string()
    .email()
    .lowercase()
    .optional()
    .messages({
      'string.email': 'El email debe tener un formato válido'
    }),

  position: Joi.string()
    .min(2)
    .max(100)
    .optional()
    .messages({
      'string.min': 'El puesto debe tener al menos 2 caracteres',
      'string.max': 'El puesto no puede exceder 100 caracteres'
    }),

  salary: Joi.number()
    .min(0)
    .optional()
    .messages({
      'number.base': 'El salario debe ser un número',
      'number.min': 'El salario no puede ser negativo'
    }),

  startDate: Joi.date()
    .max('now')
    .optional()
    .messages({
      'date.max': 'La fecha de inicio no puede ser futura'
    }),

  isActive: Joi.boolean()
    .optional()
});

// Middleware de validación para crear empleados
export const validateEmployee = (req: Request, res: Response, next: NextFunction): void => {
  const { error } = employeeSchema.validate(req.body, { abortEarly: false });
  
  if (error) {
    const errorMessages = error.details.map((detail: Joi.ValidationErrorItem) => detail.message);
    res.status(400).json({
      success: false,
      message: 'Datos de validación incorrectos',
      errors: errorMessages
    });
    return;
  }
  
  next();
};

// Middleware de validación para actualizar empleados
export const validateEmployeeUpdate = (req: Request, res: Response, next: NextFunction): void => {
  const { error } = employeeUpdateSchema.validate(req.body, { abortEarly: false });
  
  if (error) {
    const errorMessages = error.details.map((detail: Joi.ValidationErrorItem) => detail.message);
    res.status(400).json({
      success: false,
      message: 'Datos de validación incorrectos',
      errors: errorMessages
    });
    return;
  }
  
  next();
};

// Middleware de validación para búsquedas
export const validateSearchParams = (req: Request, res: Response, next: NextFunction): void => {
  const searchSchema = Joi.object({
    q: Joi.string().min(1).optional(),
    area: Joi.string().optional(),
    minAge: Joi.number().integer().min(18).max(100).optional(),
    maxAge: Joi.number().integer().min(18).max(100).optional(),
    minSeniority: Joi.number().integer().min(0).max(50).optional(),
    maxSeniority: Joi.number().integer().min(0).max(50).optional()
  });

  const { error } = searchSchema.validate(req.query, { abortEarly: false });
  
  if (error) {
    const errorMessages = error.details.map((detail: Joi.ValidationErrorItem) => detail.message);
    res.status(400).json({
      success: false,
      message: 'Parámetros de búsqueda incorrectos',
      errors: errorMessages
    });
    return;
  }
  
  next();
}; 