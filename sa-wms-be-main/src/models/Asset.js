export default (sequelize, DataTypes) => {
  const Asset = sequelize.define('Asset', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    assetNumber: {
      type: DataTypes.STRING(10),
      unique: true
    },
    assetName: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    category: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    },
    remarks: DataTypes.TEXT,
    supplierID: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'suppliers',
        key: 'id'
      }
    }
  }, {
    tableName: 'assets',
    timestamps: true
  });
  Asset.associate = (models) => {
    Asset.belongsTo(models.Supplier, {
      foreignKey: 'supplierID',
      as: 'supplier'
    });
    Asset.hasOne(models.StorageBin, {
      foreignKey: 'assetAllocation',
      as: 'storageBin'
    });

    Asset.hasMany(models.WorkOrder, {
      foreignKey: 'assetID',
      as: 'workOrders'
    });
  };

  return Asset;
};
