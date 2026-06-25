const WarehouseModel = (sequelize, DataTypes) => {
    const Warehouse = sequelize.define('Warehouse', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        warehouseNumber: {
            type: DataTypes.STRING(20),
            allowNull: false,
            unique: true,
            validate: {
                len: [3, 20]
            }
        },
        warehouseName: {
            type: DataTypes.STRING(50),
            allowNull: false,
            validate: {
                len: [2, 50]
            }
        },
        remarks: {
            type: DataTypes.TEXT
        },
        warehousesLocation: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {
        tableName: 'warehouses',
        timestamps: true,
        underscored: false
    });

    Warehouse.associate = (models) => {
        Warehouse.hasMany(models.StorageBin, {
            foreignKey: 'warehouseID',
            as: 'storageBins'
        });

        Warehouse.hasMany(models.WorkOrder, {
            foreignKey: 'warehouseID',
            as: 'workOrders'
        });
    };

    return Warehouse;
};
export default WarehouseModel;