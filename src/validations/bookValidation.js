const Joi = require("joi");

// Validation schema for creating a book
exports.createBookSchema = Joi.object({
  title: Joi.string()
    .required()
    .trim()
    .min(1)
    .max(255)
    .messages({
      "string.empty": "Title cannot be empty",
      "string.required": "Title is required",
      "string.max": "Title must not exceed 255 characters"
    }),

  author: Joi.string()
    .required()
    .trim()
    .min(1)
    .max(255)
    .messages({
      "string.empty": "Author cannot be empty",
      "string.required": "Author is required",
      "string.max": "Author must not exceed 255 characters"
    }),

  publishedYear: Joi.number()
    .integer()
    .min(1000)
    .max(new Date().getFullYear())
    .optional()
    .messages({
      "number.base": "Published year must be a number",
      "number.min": "Published year must be at least 1000",
      "number.max": `Published year cannot exceed ${new Date().getFullYear()}`
    }),

  genre: Joi.string()
    .trim()
    .max(100)
    .optional()
    .messages({
      "string.max": "Genre must not exceed 100 characters"
    }),

  price: Joi.number()
    .positive()
    .optional()
    .messages({
      "number.base": "Price must be a number",
      "number.positive": "Price must be a positive number"
    }),

  quantity: Joi.number()
    .integer()
    .min(1)
    .optional()
    .messages({
      "number.base": "Quantity must be a number",
      "number.integer": "Quantity must be an integer",
      "number.min": "Quantity must be at least 1"
    })
});

// Validation schema for updating a book (all fields optional)
exports.updateBookSchema = Joi.object({
  title: Joi.string()
    .trim()
    .min(1)
    .max(255)
    .optional()
    .messages({
      "string.empty": "Title cannot be empty",
      "string.max": "Title must not exceed 255 characters"
    }),

  author: Joi.string()
    .trim()
    .min(1)
    .max(255)
    .optional()
    .messages({
      "string.empty": "Author cannot be empty",
      "string.max": "Author must not exceed 255 characters"
    }),

  publishedYear: Joi.number()
    .integer()
    .min(1000)
    .max(new Date().getFullYear())
    .optional()
    .messages({
      "number.base": "Published year must be a number",
      "number.min": "Published year must be at least 1000",
      "number.max": `Published year cannot exceed ${new Date().getFullYear()}`
    }),

  genre: Joi.string()
    .trim()
    .max(100)
    .optional()
    .messages({
      "string.max": "Genre must not exceed 100 characters"
    }),

  price: Joi.number()
    .positive()
    .optional()
    .messages({
      "number.base": "Price must be a number",
      "number.positive": "Price must be a positive number"
    }),

  quantity: Joi.number()
    .integer()
    .min(1)
    .optional()
    .messages({
      "number.base": "Quantity must be a number",
      "number.integer": "Quantity must be an integer",
      "number.min": "Quantity must be at least 1"
    })
}).min(1).messages({
  "object.min": "At least one field is required to update"
});
