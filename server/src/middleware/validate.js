import { validationResult } from 'express-validator';
import ApiError from '../utils/ApiError.js';

const validate = (req, _res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }

  const extractedErrors = [];
  errors.array().forEach((err) => {
    extractedErrors.push({
      field: err.path,
      message: err.msg,
    });
  });

  const errorMessage = extractedErrors
    .map((e) => `${e.field}: ${e.message}`)
    .join(', ');

  return next(new ApiError(400, errorMessage, true, undefined, extractedErrors));
};

export default validate;
