import express from 'express';
import { param } from 'express-validator';
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} from '../controllers/user.controller.js';
import { protect, restrictTo } from '../middleware/auth.middleware.js';
import { validateUpdateUser, validateId } from '../validators/auth.validator.js';

const router = express.Router();

// All user routes are protected
router.use(protect);

// Admin only routes
router.get('/', restrictTo('admin'), getAllUsers);

router.route('/:id')
  .get(
    restrictTo('admin'),
    [param('id').isMongoId().withMessage('Invalid user ID format')],
    validateId,
    getUserById
  )
  .put(
    [param('id').isMongoId().withMessage('Invalid user ID format')],
    validateId,
    validateUpdateUser,
    updateUser
  )
  .delete(
    [param('id').isMongoId().withMessage('Invalid user ID format')],
    validateId,
    deleteUser
  );

export default router;