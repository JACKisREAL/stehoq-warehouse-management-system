export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('assets', {
    id: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.literal('gen_random_uuid()'),
      primaryKey: true
    },
    assetNumber: {
      type: Sequelize.STRING(10),
      unique: true
    },
    assetName: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    category: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    price: {
      type: Sequelize.DECIMAL(12,2),
      allowNull: false
    },
    remarks: {
      type: Sequelize.TEXT
    },
    supplierID: {
      type: Sequelize.UUID,
      allowNull: true,
      references: {
        model: 'suppliers',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'  
    },
    createdAt: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
    },
    updatedAt: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
    }
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('assets');
}
