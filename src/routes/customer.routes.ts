import { Router } from 'express';
import * as customerController from '../controllers/customer.controller';
import { validateCustomer } from '../middleware/validation.middleware';

const router = Router();

router.get('/', customerController.getAllCustomers);
router.get('/:id', customerController.getCustomerById);
router.get('/document/:number', customerController.getCustomerByDocument);
router.post('/', validateCustomer, customerController.createCustomer);
router.put('/:id', validateCustomer, customerController.updateCustomer);
router.delete('/:id', customerController.deleteCustomer);

export default router;
