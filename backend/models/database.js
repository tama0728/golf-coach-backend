// database.js

const mariadb = require('mariadb');
const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize(
    process.env.DB,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mariadb',
        logging: false,
    }
);

const Notice = require('./notice')(sequelize, DataTypes);

const pool = mariadb.createPool({
    host: process.env.DB_HOST, // DB 호스트
    user: process.env.DB_USER, // DB 사용자
    password: process.env.DB_PASSWORD, // DB 비밀번호
    database: process.env.DB, // DB 이름
    connectionLimit: 5        // 연결 제한 수
});

async function findUserByEmail(user_email) {
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query(
            'SELECT user_email FROM user WHERE user_email = ?',
            [user_email]
        );
        return rows.length > 0 ? rows[0] : null;
    } finally {
        if (conn) conn.release();
    }
}

async function resetPassword(user_email, newPassword) {
    let conn;
    try {
        conn = await pool.getConnection();
        const result = await conn.query(
            'UPDATE user SET user_pw = ? WHERE user_email = ?',
            [newPassword, user_email]
        );
        return result.affectedRows > 0;
    } finally {
        if (conn) conn.release();
    }
}

/**
 * 주어진 id의 사용자 레코드를 삭제합니다.
 * @param {string} id
 * @returns {Promise<boolean>} 삭제되었으면 true
 */

async function deleteUserByEmail(user_email) {
    let conn;
    try {
        conn = await pool.getConnection();
        const result = await conn.query(
            'DELETE FROM user WHERE user_email = ?',
            [user_email]
        );
        return result.affectedRows > 0;
    } finally {
        if (conn) conn.release();
    }
}

// 연결 테스트
pool.getConnection()
    .then(conn => {
        console.log('DB connected');
        conn.release();
    })
    .catch(err => {
        console.error('DB connection error:', err);
    });


module.exports = {
    pool,
    findUserByEmail,
    resetPassword,
    deleteUserByEmail,
    sequelize,
    Notice
};

