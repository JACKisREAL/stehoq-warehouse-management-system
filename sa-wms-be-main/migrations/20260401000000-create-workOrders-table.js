export const up = async (queryInterface, Sequelize) => {
    await queryInterface.createTable('workOrders', {
        id: {
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4,
            primaryKey: true,
            allowNull: false
        },
        workOrderNumber: {
            type: Sequelize.STRING(20),
            allowNull: false,
            unique: true
        },
        category: {
            type: Sequelize.ENUM('Inbound', 'Outbound'),
            allowNull: false
        },
        warehouseID: {
            type: Sequelize.UUID,
            allowNull: false,
            references: {
                model: 'warehouses',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'RESTRICT'
        },
        storageBinID: {
            type: Sequelize.UUID,
            allowNull: false,
            references: {
                model: 'storageBins',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'RESTRICT'
        },
        assetID: {
            type: Sequelize.UUID,
            allowNull: false,
            references: {
                model: 'assets',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'RESTRICT'
        },
        qty: {
            type: Sequelize.INTEGER,
            allowNull: false
        },
        remarks: {
            type: Sequelize.TEXT,
            allowNull: true
        },
        status: {
            type: Sequelize.ENUM('To-Do', 'On Progress', 'Done'),
            allowNull: false,
            defaultValue: 'To-Do'
        },
        createdBy: {
            type: Sequelize.UUID,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'RESTRICT'
        },
        createdAt: {
            type: Sequelize.DATE,
            allowNull: false,
            defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        updatedAt: {
            type: Sequelize.DATE,
            allowNull: false,
            defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        }
    });

    // Add indexes for foreign keys and frequently queried columns
    await queryInterface.addIndex('workOrders', ['warehouseID']);
    await queryInterface.addIndex('workOrders', ['storageBinID']);
    await queryInterface.addIndex('workOrders', ['assetID']);
    await queryInterface.addIndex('workOrders', ['createdBy']);
    await queryInterface.addIndex('workOrders', ['status']);
};

export const down = async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('workOrders');
};
