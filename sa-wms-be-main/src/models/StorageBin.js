const StorageBinModel = (sequelize, DataTypes) => {
    const StorageBin = sequelize.define('StorageBin', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        warehouseID: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'warehouses',
                key: 'id'
            }
        },
        storageBinAddress: {
            type: DataTypes.STRING(20),
            allowNull: false,
            unique: true,
            validate: {
                len: [1, 20]
            }
        },
        category: {
            type: DataTypes.STRING(50),
            allowNull: false,
            validate: {
                len: [1, 50]
            }
        },
        assetAllocation: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'assets',
                key: 'id'
            }
        },
        remarks: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {
        tableName: 'storageBins',
        timestamps: true,
        underscored: false
    });

    StorageBin.associate = (models) => {
        StorageBin.belongsTo(models.Warehouse, {
            foreignKey: 'warehouseID',
            as: 'warehouse'
        });
        StorageBin.belongsTo(models.Asset, {
            foreignKey: 'assetAllocation',
            as: 'asset',
            onDelete: 'SET NULL'
        });

        StorageBin.hasMany(models.WorkOrder, {
            foreignKey: 'storageBinID',
            as: 'workOrders'
        });
    };

    return StorageBin;
};
export default StorageBinModel;
