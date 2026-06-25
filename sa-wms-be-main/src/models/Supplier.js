const SupplierModel = (sequelize, DataTypes) => {
  const Supplier = sequelize.define('Supplier', {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4
    },
    supplierNumber: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: true
    },
    supplierName: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    supplierCategory: {
      type: DataTypes.ENUM('Local', 'Import'),
      allowNull: false
    },
    address: {
      type: DataTypes.TEXT
    }
  }, {
    tableName: 'suppliers',
    timestamps: true,
    paranoid: true
  });

  Supplier.associate = (models) => {
    Supplier.hasMany(models.Asset, {
      foreignKey: 'supplierID'
    });
  };

  return Supplier;
};

export default SupplierModel;