import { Router } from 'express';
import { getAllItems, getItemById, createItem, updateItem } from '../controllers/itemController.js';
import { validateItemCreate, validateItemPatch } from '../middleware/validation/itemValidation.js';

const router = Router();

router.get('/', getAllItems);
router.get('/:id', getItemById);
router.post('/', validateItemCreate, createItem);
router.patch('/:id', validateItemPatch, updateItem);

export default router;