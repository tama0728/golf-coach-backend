// controllers/userController.js

const { pool, deleteUserById } = require('../models/database');
const { body, validationResult } = require('express-validator');

/**
 * 전체 사용자 조회
 */
exports.users = async (req, res) => {
    let conn;  // 여기서 선언
    try {
        conn = await pool.getConnection();
        const rows = await conn.query('SELECT * FROM user');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    } finally {
        if (conn) await conn.release();  // 할당 여부를 체크하고 해제
    }
};

/**
 * 회원탈퇴(Delete)
 */
// 회원탈퇴 validation 미들웨어 (JWT에서 user_email 추출이므로 별도 body 검증은 필요 없음)

exports.deleteUserByToken = async (req, res) => {
    // JWT에서 user_email 추출
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const user_email = req.user?.user_email;
        if (!user_email) return res.status(401).json({ error: '인증 정보가 없습니다.' });
        let conn = await pool.getConnection();
        const result = await conn.query(
            'DELETE FROM user WHERE user_email = ?',
            [user_email]
        );
        conn.release();
        if (result.affectedRows > 0) {
            return res.json({ message: '회원 탈퇴 성공' });
        } else {
            return res.status(404).json({ error: '사용자를 찾을 수 없습니다.' });
        }
    } catch (err) {
        console.error('deleteUserByToken 에러:', err);
        return res.status(500).json({ error: err.message });
    }
};

/**
 * 내 프로필(user_nickname, batting_side, profile_image) 반환
 */
exports.getMyProfile = async (req, res) => {
    let conn;
    try {
        const user_email = req.user?.user_email;
        if (!user_email) {
            return res.status(400).json({ message: 'user_email이 없습니다.' });
        }
        conn = await pool.getConnection();
        const rows = await conn.query('SELECT user_email, user_nickname, batting_side, profile_image_url FROM user WHERE user_email = ?', [user_email]);
        if (rows.length === 0) {
            return res.status(404).json({ message: '사용자를 찾을 수 없습니다.' });
        }
        return res.json({ 
            user_nickname: rows[0].user_nickname, 
            batting_side: rows[0].batting_side, 
            user_email: rows[0].user_email,
            profile_image: rows[0].profile_image_url || 'assets/profile/profile1.png'
        });
    } catch (err) {
        console.error('getMyProfile 에러:', err);
        return res.status(500).json({ message: '서버 오류' });
    } finally {
        if (conn) await conn.release();
    }
};

/**
 * 타석 정보 수정 (좌/우)
 */
exports.updateBattingSide = async (req, res) => {
    const { batting_side } = req.body;
    const user_email = req.user?.user_email;

    // 입력값 검증
    if (!user_email) {
        return res.status(401).json({ error: '인증 정보가 없습니다.' });
    }

    // 숫자로 변환 (0: 좌, 1: 우)
    let battingSideValue;
    console.log("batting_side: ", batting_side);
    if (batting_side === 0) {
        battingSideValue = 0;
    } else if (batting_side === 1) {
        battingSideValue = 1;
    } else {
        return res.status(400).json({ error: '타석 정보는 0 또는 1이어야 합니다.' });
    }

    let conn;
    try {
        conn = await pool.getConnection();
        
        // 사용자 존재 확인
        const userCheck = await conn.query(
            'SELECT user_email FROM user WHERE user_email = ?',
            [user_email]
        );
        
        if (userCheck.length === 0) {
            return res.status(404).json({ error: '사용자를 찾을 수 없습니다.' });
        }

        // 타석 정보 업데이트
        const result = await conn.query(
            'UPDATE user SET batting_side = ? WHERE user_email = ?',
            [batting_side, user_email]
        );

        if (result.affectedRows > 0) {
            return res.json({ 
                message: '타석 정보가 성공적으로 수정되었습니다.',
                batting_side: battingSideValue,
                batting_side_text: battingSideValue === 0 ? '우' : '좌'
            });
        } else {
            return res.status(500).json({ error: '타석 정보 수정에 실패했습니다.' });
        }
    } catch (err) {
        console.error('updateBattingSide 에러:', err);
        return res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};

/**
 * 프로필 이미지 업데이트
 */
exports.updateProfileImage = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    let conn;
    try {
        const user_email = req.user?.user_email;
        if (!user_email) {
            return res.status(401).json({ error: '인증 정보가 없습니다.' });
        }

        const { profile_image } = req.body;
        if (!profile_image) {
            return res.status(400).json({ error: '프로필 이미지 경로가 필요합니다.' });
        }

        // 허용된 프로필 이미지 경로 검증
        const allowedImages = [
            'assets/profile/profile1.png',
            'assets/profile/profile2.png',
            'assets/profile/profile3.png'
        ];

        if (!allowedImages.includes(profile_image)) {
            return res.status(400).json({ error: '유효하지 않은 프로필 이미지입니다.' });
        }

        conn = await pool.getConnection();
        const result = await conn.query(
            'UPDATE user SET profile_image_url = ? WHERE user_email = ?',
            [profile_image, user_email]
        );

        if (result.affectedRows > 0) {
            return res.json({ 
                message: '프로필 이미지가 업데이트되었습니다.',
                profile_image: profile_image
            });
        } else {
            return res.status(404).json({ error: '사용자를 찾을 수 없습니다.' });
        }
    } catch (err) {
        console.error('updateProfileImage 에러:', err);
        return res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};
