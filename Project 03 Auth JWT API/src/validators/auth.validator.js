import { body, validationResult } from 'express-validator';
import Joi from 'joi';

// ---------- Joi Schemas ----------
const registerJoiSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(30).required()
});

const loginJoiSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const updateUserJoiSchema = Joi.object({
  name: Joi.string().min(2).max(50),
  email: Joi.string().email()
}).min(1);

// ---------- Express Validator middleware ----------
const validateRegister = (req, res, next) => {
  const { error } = registerJoiSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message
    }));
    return res.status(400).json({
      success: false,
      errors
    });
  }
  next();
};

const validateLogin = (req, res, next) => {
  const { error } = loginJoiSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message
    }));
    return res.status(400).json({
      success: false,
      errors
    });
  }
  next();
};

const validateUpdateUser = (req, res, next) => {
  const { error } = updateUserJoiSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message
    }));
    return res.status(400).json({
      success: false,
      errors
    });
  }
  next();
};

// Express validator for ID param (if needed)
const validateId = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }
  next();
};

export {
  validateRegister,
  validateLogin,
  validateUpdateUser,
  validateId
};