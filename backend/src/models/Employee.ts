import mongoose, { Document, Schema } from 'mongoose';

export interface IEmployee extends Document {
  fullName: string;
  age: number;
  area: string;
  seniority: number;
  phone: string;
  email: string;
  position: string;
  salary: number;
  startDate: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const employeeSchema = new Schema<IEmployee>({
  fullName: {
    type: String,
    required: [true, 'El nombre completo es obligatorio'],
    trim: true,
    minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
    maxlength: [100, 'El nombre no puede exceder 100 caracteres']
  },
  age: {
    type: Number,
    required: [true, 'La edad es obligatoria'],
    min: [18, 'La edad mínima es 18 años'],
    max: [100, 'La edad máxima es 100 años']
  },
  area: {
    type: String,
    required: [true, 'El área es obligatoria'],
    enum: {
      values: [
        'Desarrollo',
        'Marketing',
        'Recursos Humanos',
        'Ventas',
        'Soporte Técnico',
        'Finanzas',
        'Operaciones',
        'Investigación y Desarrollo'
      ],
      message: 'El área debe ser una de las opciones válidas'
    }
  },
  seniority: {
    type: Number,
    required: [true, 'La antigüedad es obligatoria'],
    min: [0, 'La antigüedad no puede ser negativa'],
    max: [50, 'La antigüedad máxima es 50 años']
  },
  phone: {
    type: String,
    required: [true, 'El teléfono es obligatorio'],
    match: [
      /^[\+]?[1-9][\d]{0,15}$/,
      'El teléfono debe tener un formato válido'
    ]
  },
  email: {
    type: String,
    required: [true, 'El email es obligatorio'],
    unique: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'El email debe tener un formato válido'
    ]
  },
  position: {
    type: String,
    required: [true, 'El puesto es obligatorio'],
    trim: true,
    minlength: [2, 'El puesto debe tener al menos 2 caracteres'],
    maxlength: [100, 'El puesto no puede exceder 100 caracteres']
  },
  salary: {
    type: Number,
    required: [true, 'El salario es obligatorio'],
    min: [0, 'El salario no puede ser negativo']
  },
  startDate: {
    type: Date,
    required: [true, 'La fecha de inicio es obligatoria'],
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: {
    transform: (doc, ret: any) => {
      const { _id, __v, ...cleanRet } = ret;
      return {
        id: _id,
        ...cleanRet
      };
    }
  }
});

// Índices para mejorar el rendimiento de las consultas
employeeSchema.index({ area: 1 });
employeeSchema.index({ isActive: 1 });
employeeSchema.index({ email: 1 }, { unique: true });

// Middleware pre-save para validaciones adicionales
employeeSchema.pre('save', function(next) {
  // Validar que la fecha de inicio no sea futura
  if (this.startDate > new Date()) {
    return next(new Error('La fecha de inicio no puede ser futura'));
  }
  
  // Validar que la edad sea consistente con la antigüedad
  if (this.age < this.seniority) {
    return next(new Error('La edad debe ser mayor que la antigüedad'));
  }
  
  next();
});

export const Employee = mongoose.model<IEmployee>('Employee', employeeSchema); 