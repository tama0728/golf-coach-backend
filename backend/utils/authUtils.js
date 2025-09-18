const bcrypt = require('bcryptjs');

// 이메일 중복 확인
async function isEmailDuplicate(conn, user_email) {
    const rows = await conn.query(
        'SELECT user_email FROM user WHERE user_email = ?',
        [user_email]
    );
    return rows.length > 0;
}

// 비밀번호 해싱
async function hashPassword(password) {
    return await bcrypt.hash(password, 10);
}

module.exports = {
    isEmailDuplicate,
    hashPassword
}; 