import { Request, Response, NextFunction } from 'express';
import { z, ZodError } from 'zod';

export const customerSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(100, 'El nombre no puede exceder 100 caracteres'),
  email: z.string().email('Email inválido').max(100, 'El email no puede exceder 100 caracteres'),
  documentNumber: z.string()
    .min(1, 'El número de documento es requerido')
    .max(20, 'El número de documento no puede exceder 20 caracteres')
    .refine(val => /^[A-Za-z0-9-]+$/.test(val), {
      message: 'El número de documento solo puede contener letras, números y guiones'
    }),
  phone: z.string().max(20, 'El teléfono no puede exceder 20 caracteres').optional(),
  address: z.string().optional()
});

export const validateCustomer = (req: Request, res: Response, next: NextFunction) => {
  try {
    customerSchema.parse(req.body);
    next();
  } catch (err: unknown) {
    if (err instanceof ZodError) {
      const formatted = err.flatten();
      const details = Object.entries(formatted.fieldErrors).flatMap(([field, messages]) =>
        Array.isArray(messages)
          ? messages.map(message => ({ field, message }))
          : []
      );

      return res.status(400).json({
        error: 'Validation Error',
        details
      });
    }
    next(err);
  }
};
