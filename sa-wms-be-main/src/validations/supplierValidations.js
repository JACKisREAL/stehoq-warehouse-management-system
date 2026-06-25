import { body, validationResult } from 'express-validator';
import db from '../models/index.js';

const { Supplier } = db;
  const SUPPLIER_CATEGORIES = ['Local', 'Import'];

class SupplierValidations {

  static validateSupplier() {
    return [
      body('supplierName')
        .notEmpty()
        .withMessage('Supplier name wajib diisi'),

      body('supplierCategory')
        .isIn(['Local', 'Import'])
        .withMessage('Category harus Local atau Import'),
    ];
  }

  static handleValidationErrors() {
    return (req, res, next) => {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      next();
    };
  }

}

export default SupplierValidations;