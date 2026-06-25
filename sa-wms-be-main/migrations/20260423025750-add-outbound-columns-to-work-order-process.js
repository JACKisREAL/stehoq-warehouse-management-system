export const up = async (queryInterface, Sequelize) => {
  await queryInterface.addColumn('workOrderProcesses', 'outboundWorkOrderID', {
    type: Sequelize.UUID,
    allowNull: true,
    references: {
      model: 'workOrders',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'SET NULL'
  });

  await queryInterface.addColumn('workOrderProcesses', 'outboundScannedAt', {
    type: Sequelize.DATE,
    allowNull: true
  });

  await queryInterface.addColumn('workOrderProcesses', 'outboundScannedBy', {
    type: Sequelize.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'SET NULL'
  });
};

export const down = async (queryInterface, Sequelize) => {
  await queryInterface.removeColumn('workOrderProcesses', 'outboundWorkOrderID');
  await queryInterface.removeColumn('workOrderProcesses', 'outboundScannedAt');
  await queryInterface.removeColumn('workOrderProcesses', 'outboundScannedBy');
};
