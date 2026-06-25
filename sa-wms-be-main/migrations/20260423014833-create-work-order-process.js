export const up = async (queryInterface, Sequelize) => {
  await queryInterface.createTable('workOrderProcesses', {
    id: {
      allowNull: false,
      primaryKey: true,
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV4
    },
    workOrderID: {
      type: Sequelize.UUID,
      allowNull: false,
      references: {
        model: 'workOrders',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    assetID: {
      type: Sequelize.UUID,
      allowNull: false,
      references: {
        model: 'assets',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    labelCode: {
      type: Sequelize.STRING(30),
      allowNull: false,
      unique: true
    },
    scannedAt: {
      type: Sequelize.DATE,
      allowNull: true
    },
    scannedBy: {
      type: Sequelize.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    },
    createdAt: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
    },
    updatedAt: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
    }
  });

  await queryInterface.addIndex('workOrderProcesses', ['workOrderID']);
  await queryInterface.addIndex('workOrderProcesses', ['assetID']);
  await queryInterface.addIndex('workOrderProcesses', ['labelCode']);
};

export const down = async (queryInterface, Sequelize) => {
  await queryInterface.dropTable('workOrderProcesses');
};