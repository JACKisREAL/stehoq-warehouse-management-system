const WorkOrderModel = (sequelize, DataTypes) => {
    const WorkOrder = sequelize.define('WorkOrder', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        workOrderNumber: {
            type: DataTypes.STRING(20),
            allowNull: false,
            unique: true,
            validate: {
                len: [5, 20]
            }
        },
        category: {
            type: DataTypes.ENUM('Inbound', 'Outbound'),
            allowNull: false,
            validate: {
                isIn: [['Inbound', 'Outbound']]
            }
        },
        warehouseID: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'warehouses',
                key: 'id'
            }
        },
        storageBinID: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'storageBins',
                key: 'id'
            }
        },
        assetID: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'assets',
                key: 'id'
            }
        },
        qty: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1
            }
        },
        remarks: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        status: {
            type: DataTypes.ENUM('To-Do', 'On Progress', 'Done'),
            allowNull: false,
            defaultValue: 'To-Do',
            validate: {
                isIn: [['To-Do', 'On Progress', 'Done']]
            }
        },
        createdBy: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
        }
    }, {
        tableName: 'workOrders',
        timestamps: true,
        underscored: false
    });

    WorkOrder.associate = (models) => {
        WorkOrder.belongsTo(models.Warehouse, {
            foreignKey: 'warehouseID',
            as: 'warehouse'
        });

        WorkOrder.belongsTo(models.StorageBin, {
            foreignKey: 'storageBinID',
            as: 'storageBin'
        });

        WorkOrder.belongsTo(models.Asset, {
            foreignKey: 'assetID',
            as: 'asset'
        });

        WorkOrder.belongsTo(models.User, {
            foreignKey: 'createdBy',
            as: 'creator'
        });
    };

    return WorkOrder;
};

export default WorkOrderModel;
