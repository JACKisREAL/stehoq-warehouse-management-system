import { body, validationResult } from "express-validator";
import db from "../models/index.js";


const { Supplier } = db;

const ASSET_CATEGORIES = [
  "Small Asset",
  "Medium Asset",
  "Large Asset",
];

class AssetValidations {

  static validateAsset() {
    return [

      body("assetName")
        .notEmpty()
        .withMessage("Asset name wajib diisi"),

      body("category")
        .isIn(ASSET_CATEGORIES)
        .withMessage("Category tidak valid"),

      body("price")
      .isDecimal()
      .withMessage("Price harus berupa angka"),


      body("supplierID")
      .optional({ nullable: true })
      .isUUID()
      .withMessage("supplierID harus format UUID yang valid")
      .custom(async (value) => {
          if (value) {
            const existingSupplier = await Supplier.findByPk(value);

            if (!existingSupplier) {
              throw new Error("supplierID tidak ditemukan di database");
            }
          }

          return true;
        }),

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

export default AssetValidations;