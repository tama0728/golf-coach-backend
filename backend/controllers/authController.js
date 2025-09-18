// controllers/authController.js

// require('dotenv').config();
const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');
const { pool } = require('../models/database');
const { isEmailDuplicate, hashPassword } = require('../utils/authUtils');
const { body, validationResult } = require('express-validator');

// 회원가입 validation 미들웨어 예시
exports.validateSignup = [
    body('user_email').isEmail().withMessage('유효한 이메일을 입력하세요.'),
    body('user_pw').isLength({ min: 6 }).withMessage('비밀번호는 6자 이상이어야 합니다.'),
    body('user_name').notEmpty().withMessage('이름을 입력하세요.'),
    body('batting_side').notEmpty().withMessage('타석 정보를 입력하세요.'),
    body('phone_num').isMobilePhone().withMessage('유효한 전화번호를 입력하세요.'),
];

// 1) 회원가입
exports.signup = async (req, res) => {
    const { user_email, user_pw, user_nickname, batting_side, phone_num } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        // 이메일 중복 확인
        const dup = await isEmailDuplicate(conn, user_email);
        if (dup) {
            return res.status(409).json({ error: '이미 존재하는 이메일입니다.' });
        }
        // 비밀번호 해싱
        const hashed = await hashPassword(user_pw);
        // 신규 사용자 삽입
        await conn.query(
            `INSERT INTO user (user_email, user_pw, user_nickname, batting_side, phone_num)
             VALUES (?, ?, ?, ?, ?)` ,
            [user_email, hashed, user_nickname, batting_side, phone_num]
        );
        res.status(201).json({ message: '회원가입 성공' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};

// 2) 로그인
exports.login = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const { user_email, user_pw } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query(
            'SELECT user_email, user_pw, user_nickname, batting_side, phone_num FROM user WHERE user_email = ?',
            [user_email]
        );
        if (rows.length === 0) {
            return res.status(401).json({ error: '잘못된 계정 정보입니다.' });
        }
        const user = rows[0];
        const match = await bcrypt.compare(user_pw, user.user_pw);
        if (!match) {
            return res.status(401).json({ error: '잘못된 비밀번호입니다.' });
        }
        // JWT 토큰 발급 (payload에 user_email 포함)
        const token = jwt.sign(
            { user_email: user.user_email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        res.json({
            token,
            user_email: user.user_email,
            user_nickname: user.user_nickname,
            batting_side: user.batting_side,
            phone_num: user.phone_num
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};

// 3) 이메일 중복 확인
exports.checkUserEmail = async (req, res) => {
    const { user_email } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query(
            'SELECT user_email FROM user WHERE user_email = ?',
            [user_email]
        );
        if (rows.length > 0) {
            return res.status(409).json({ error: '이미 존재하는 이메일입니다.' });
        }
        res.json({ message: '사용 가능한 이메일입니다.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};

// 4) 비밀번호 확인
exports.checkPassword = async (req, res) => {
    const { user_email, user_pw } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query(
            'SELECT user_pw FROM user WHERE user_email = ?',
            [user_email]
        );
        if (rows.length === 0) {
            return res.status(404).json({ error: '일치하는 사용자 정보가 없습니다.' });
        }
        const user = rows[0];
        const match = await bcrypt.compare(user_pw, user.user_pw);
        if (!match) {
            return res.status(401).json({ error: '비밀번호가 일치하지 않습니다.' });
        }
        res.json({ message: '비밀번호 확인 성공' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};

// 5) 비밀번호 변경
exports.changePassword = async (req, res) => {
    const { user_email, user_pw } = req.body;

    if (!user_email || !user_pw) {
        return res.status(400).json({ error: 'user_email과 user_pw가 필요합니다.' });
    }

    let conn;
    try {
        conn = await pool.getConnection();
        // 해당 이메일이 실제로 존재하는지 확인
        const rows = await conn.query(
            'SELECT user_email FROM user WHERE user_email = ?',
            [user_email]
        );

        if (rows.length === 0) {
            // 이메일이 DB에 없음
            return res.status(404).json({ error: '해당 이메일의 사용자를 찾을 수 없습니다.' });
        }

        const hashed = await hashPassword(user_pw);
        await conn.query(
            'UPDATE user SET user_pw = ? WHERE user_email = ?',
            [hashed, user_email]
        );
        res.json({ message: '비밀번호 변경 성공' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};

// 6) 회원탈퇴 (JWT)
exports.deleteMe = async (req, res) => {
    const { user_email } = req.user;
    let conn;
    try {
        conn = await pool.getConnection();
        const result = await conn.query(
            'DELETE FROM user WHERE user_email = ?',
            [user_email]
        );
        if (result.affectedRows > 0) {
            res.json({ message: '회원 탈퇴 성공' });
        } else {
            res.status(404).json({ error: '사용자를 찾을 수 없습니다.' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};

// 7) 이메일 찾기 (이름+전화번호로 사용자 이메일 조회)
exports.findEmail = async (req, res) => {
    const { user_nickname, phone_num } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query(
            'SELECT user_email FROM user WHERE user_nickname = ? AND phone_num = ?',
            [user_nickname, phone_num]
        );
        if (rows.length === 0) {
            return res.status(404).json({ error: '일치하는 정보가 없습니다.' });
        }
        res.json({
            message: '고객님의 이메일을 찾았습니다.',
            email: rows[0].user_email
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};

// 8) 비밀번호 재설정 (이메일+이름+전화번호 검증 후)
exports.findPassword = async (req, res) => {
    const { user_email, user_nickname, phone_num, newPassword } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query(
            'SELECT user_email FROM user WHERE user_email = ? AND user_nickname = ? AND phone_num = ?',
            [user_email, user_nickname, phone_num]
        );
        if (rows.length === 0) {
            return res.status(404).json({ error: '일치하는 정보가 없습니다.' });
        }
        const hashed = await hashPassword(newPassword);
        await conn.query(
            'UPDATE user SET user_pw = ? WHERE user_email = ?',
            [hashed, user_email]
        );
        res.json({ message: '비밀번호 재설정 성공' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};

// 닉네임(user_name) 중복 확인
exports.checkUsername = async (req, res) => {
    const { user_nickname } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query(
            'SELECT user_nickname FROM user WHERE user_nickname = ?',
            [user_nickname]
        );
        if (rows.length > 0) {
            return res.status(409).json({ error: '이미 사용 중인 닉네임입니다.' });
        }
        res.status(200).json({ message: '사용 가능한 닉네임입니다.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};