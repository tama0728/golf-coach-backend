const { DataTypes } = require('sequelize');
const sequelize = require('./database'); // Sequelize 인스턴스
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: { isEmail: true }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    profile_image_url: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: 'assets/profile/profile1.png'
    }
});

// 비밀번호 해시화 (생성 전)
User.beforeCreate(async (user) => {
    user.password = await bcrypt.hash(user.password, 10);
});

module.exports = User;
