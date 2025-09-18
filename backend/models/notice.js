module.exports = (sequelize, DataTypes) => {
  const Notice = sequelize.define('Notice', {
    notice_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    admin_email: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    views: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: true
    }
  }, {
    timestamps: false,
    tableName: 'notice'
  });
  return Notice;
}; 