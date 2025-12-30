module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    email: { type: DataTypes.STRING, unique: true },
    role: { type: DataTypes.ENUM('USER', 'ADMIN') }
  });

  User.associate = models => {
    User.hasMany(models.Order);
  };

  return User;
};
