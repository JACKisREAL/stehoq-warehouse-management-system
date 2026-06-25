export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('suppliers', {
    id: {
      type: Sequelize.UUID,
      primaryKey: true,
      defaultValue: Sequelize.UUIDV4
    },

    supplierNumber: {
      type: Sequelize.STRING(10),
      allowNull: false,
      unique: true
    },

    supplierName: {
      type: Sequelize.STRING,
      allowNull: false
    },

    supplierCategory: {
      type: Sequelize.ENUM('Local', 'Import'),
      allowNull: false
    },

    address: {
      type: Sequelize.TEXT
    },

    createdAt: {
      type: Sequelize.DATE
    },

    updatedAt: {
      type: Sequelize.DATE
    },

    deletedAt: {
      type: Sequelize.DATE
    }
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('suppliers');
}
