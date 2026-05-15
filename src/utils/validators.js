const Joi = require('joi');

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('admin', 'user')
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const routeSchema = Joi.object({
  source: Joi.string().hex().length(24).required(),
  destination: Joi.string().hex().length(24).required(),
  distance: Joi.number().min(0.1).required(),
  travelTime: Joi.number().min(1).required(),
  fuelCost: Joi.number().min(0).required(),
  trafficCondition: Joi.string().valid('Clear', 'Moderate', 'Heavy'),
  isBlocked: Joi.boolean()
});

const updateRouteStatusSchema = Joi.object({
  trafficCondition: Joi.string().valid('Clear', 'Moderate', 'Heavy'),
  isBlocked: Joi.boolean()
});

module.exports = {
  registerSchema,
  loginSchema,
  routeSchema,
  updateRouteStatusSchema
};
