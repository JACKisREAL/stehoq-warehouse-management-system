export const up = async (queryInterface, Sequelize) => {
  await queryInterface.createTable('warehouses', {
    id: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    warehouseNumber:{
      type: Sequelize.STRING(20),
      allowNull: false,
      unique: true
    },
    warehouseName: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    remarks: {
      type: Sequelize.TEXT
    },
    warehousesLocation: {
      type: Sequelize.TEXT,
      allowNull: true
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
};
export const down = async (queryInterface, Sequelize) => {
  await queryInterface.dropTable('warehouses');
};
