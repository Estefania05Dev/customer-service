import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import logger from '../utils/logger';

const prisma = new PrismaClient();

// Obtener todos los clientes
export const getAllCustomers = async (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  try {
    const customers = await prisma.customer.findMany();
    res.json(customers);
  } catch (error) {
    next(error);
  }
};

// Obtener un cliente por ID
export const getCustomerById = async (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const customer = await prisma.customer.findUnique({
      where: { id: Number(id) }
    });
    
    if (!customer) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    
    res.json(customer);
  } catch (error) {
    next(error);
  }
};

// Buscar cliente por número de documento
export const getCustomerByDocument = async (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  try {
    const { number } = req.params;
    
    const customer = await prisma.customer.findUnique({
      where: { documentNumber: number }
    });
    
    if (!customer) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    
    res.json(customer);
  } catch (error) {
    next(error);
  }
};

// Crear un nuevo cliente
export const createCustomer = async (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  try {
    const { name, email, documentNumber, phone, address } = req.body;
    
    const newCustomer = await prisma.customer.create({
      data: {
        name,
        email,
        documentNumber,
        phone,
        address
      }
    });
    
    logger.info(`Cliente creado: ${newCustomer.id}`);
    res.status(201).json(newCustomer);
  } catch (error) {
    next(error);
  }
};

// Actualizar un cliente
export const updateCustomer = async (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { name, email, documentNumber, phone, address } = req.body;
    
    const updatedCustomer = await prisma.customer.update({
      where: { id: Number(id) },
      data: {
        name,
        email,
        documentNumber,
        phone,
        address
      }
    });
    
    logger.info(`Cliente actualizado: ${updatedCustomer.id}`);
    res.json(updatedCustomer);
  } catch (error) {
    next(error);
  }
};

// Eliminar un cliente
export const deleteCustomer = async (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    
    await prisma.customer.delete({
      where: { id: Number(id) }
    });
    
    logger.info(`Cliente eliminado: ${id}`);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
