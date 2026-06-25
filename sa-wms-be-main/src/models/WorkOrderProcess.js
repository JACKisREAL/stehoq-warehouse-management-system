const WorkOrderProcessModel = (sequelize, DataTypes) => {
    const WorkOrderProcess = sequelize.define('WorkOrderProcess', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        workOrderID: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'workOrders',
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
        labelCode: {
            type: DataTypes.STRING(30),
            allowNull: false,
            unique: true
        },
        scannedAt: {
            type: DataTypes.DATE,
            allowNull: true
        },
        scannedBy: {
            type: DataTypes.UUID,
            allowNull: true,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        outboundWorkOrderID: {
            type: DataTypes.UUID,
            allowNull: true,
            references: {
                model: 'workOrders',
                key: 'id'
            }
        },
        outboundScannedAt: {
            type: DataTypes.DATE,
            allowNull: true
        },
        outboundScannedBy: {
            type: DataTypes.UUID,
            allowNull: true,
            references: {
                model: 'users',
                key: 'id'
            }
        }
    }, {
        tableName: 'workOrderProcesses',
        timestamps: true
    });

    WorkOrderProcess.associate = (models) => {
        WorkOrderProcess.belongsTo(models.WorkOrder, {
            foreignKey: 'workOrderID',
            as: 'workOrder'
        });
        WorkOrderProcess.belongsTo(models.Asset, {
            foreignKey: 'assetID',
            as: 'asset'
        });
        WorkOrderProcess.belongsTo(models.User, {
            foreignKey: 'scannedBy',
            as: 'scanner'
        });
        WorkOrderProcess.belongsTo(models.WorkOrder, {
            foreignKey: 'outboundWorkOrderID',
            as: 'outboundWorkOrder'
        });
        WorkOrderProcess.belongsTo(models.User, {
            foreignKey: 'outboundScannedBy',
            as: 'outboundScanner'
        });
    };

    return WorkOrderProcess;
};

export default WorkOrderProcessModel;