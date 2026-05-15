const Joi = require('joi');
const ErrorResponse = require('../utils/errorResponse');

const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error } = schema.validate(req[property], { abortEarly: false });
    if (error) {
      const message = error.details.map(i => i.message).join(', ');
      return next(new ErrorResponse(message, 400));
    }
    next();
  };
};

module.exports = validate;
