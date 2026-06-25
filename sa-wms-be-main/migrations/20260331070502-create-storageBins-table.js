export const up = async (queryInterface, Sequelize) => {
  await queryInterface.createTable('storageBins', {
    id: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    warehouseID:{
      type: Sequelize.UUID,
      references: {
        model: 'warehouses',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'  
    },
    storageBinAddress: {
      type: Sequelize.STRING(20),
      allowNull: false,
      unique: true
    },
    category: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    assetAllocation: {
      type: Sequelize.UUID,
      references: {
        model: 'assets',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'  
    },
    remarks: {
      type: Sequelize.TEXT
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
  await queryInterface.dropTable('storageBins');
};
