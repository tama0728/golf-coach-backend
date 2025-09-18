// routes/authRoute.js

const express        = require('express');
const router         = express.Router();
const authController = require('../controllers/authController'); // controllers 폴더 안 authController.js
const { deleteMe } = require('../controllers/authController');
const { authenticateJWT } = require('../middleware/auth');

/**
 * @swagger
 * /api/auth/signup:
 *   post:
 *     summary: 회원가입
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_email
 *               - user_pw
 *               - user_nickname
 *               - location_agree
 *             properties:
 *               user_email:
 *                 type: string
 *                 description: 사용자 이메일
 *               user_pw:
 *                 type: string
 *                 description: 비밀번호
 *               user_nickname:
 *                 type: string
 *                 description: 사용자 이름
 *               batting_side:
 *                 type: integer
 *                 description: 티석 방향
 *               phone_num:
 *                 type: string
 *                 description: 사용자 전화번호
 *     responses:
 *       201:
 *         description: 회원가입 성공
 *       400:
 *         description: 이미 존재하는 이메일
 *       500:
 *         description: 서버 오류
 */
router.post('/signup', authController.signup);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: 로그인
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_email
 *               - user_pw
 *             properties:
 *               user_email:
 *                 type: string
 *                 description: 사용자 이메일
 *               user_pw:
 *                 type: string
 *                 description: 비밀번호
 *     responses:
 *       200:
 *         description: 로그인 성공 (JWT 토큰 반환)
 *       401:
 *         description: 잘못된 계정 정보 또는 비밀번호
 *       500:
 *         description: 서버 오류
 */
router.post('/login', authController.login);

/**
 * @swagger
 * /api/auth/check-user_email:
 *   post:
 *     summary: 이메일 중복 확인
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_email
 *             properties:
 *               user_email:
 *                 type: string
 *                 description: 사용자 이메일
 *     responses:
 *       200:
 *         description: 사용 가능한 이메일
 *       400:
 *         description: 이미 존재하는 이메일
 *       500:
 *         description: 서버 오류
 */
router.post('/check-user_email',        authController.checkUserEmail);

// 3-1) 닉네임 중복 확인
//    POST /api/auth/check-username
router.post('/check-username', authController.checkUsername);

/**
 * @swagger
 * /api/auth/check-password:
 *   post:
 *     summary: 비밀번호 확인
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_email
 *               - user_pw
 *             properties:
 *               user_email:
 *                 type: string
 *                 description: 사용자 이메일
 *               user_pw:
 *                 type: string
 *                 description: 비밀번호
 *     responses:
 *       200:
 *         description: 비밀번호 확인 성공
 *       400:
 *         description: 일치하는 사용자 정보 없음
 *       401:
 *         description: 비밀번호 불일치
 *       500:
 *         description: 서버 오류
 */
router.post('/check-password', authController.checkPassword);

/**
 * @swagger
 * /api/auth/change-password:
 *   post:
 *     summary: 비밀번호 변경
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_email
 *               - user_pw
 *             properties:
 *               user_email:
 *                 type: string
 *                 description: 사용자 이메일
 *               user_pw:
 *                 type: string
 *                 description: 새 비밀번호
 *     responses:
 *       200:
 *         description: 비밀번호 변경 성공
 *       404:
 *         description: 이메일 없음
 *       500:
 *         description: 서버 오류
 */
router.post('/change-password', authController.changePassword);

/**
 * @swagger
 * /api/auth/find-email:
 *   post:
 *     summary: 이메일 찾기
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_nickname
 *               - phoneNum
 *             properties:
 *               user_nickname:
 *                 type: string
 *                 description: 사용자 이름
 *               phoneNum:
 *                 type: string
 *                 description: 전화번호
 *     responses:
 *       200:
 *         description: 이메일 반환
 *       400:
 *         description: user_email 또는 user_pw가 입력되지 않음
 *       404:
 *         description: 일치하는 정보 없음
 *       500:
 *         description: 서버 오류
 */
router.post('/find-email', authController.findEmail);

/**
 * @swagger
 * /api/auth/find-password:
 *   post:
 *     summary: 비밀번호 재설정
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_email
 *               - user_nickname
 *               - phoneNum
 *               - newPassword
 *             properties:
 *               user_email:
 *                 type: string
 *                 description: 사용자 이메일
 *               user_nickname:
 *                 type: string
 *                 description: 사용자 이름
 *               phoneNum:
 *                 type: string
 *                 description: 전화번호
 *               newPassword:
 *                 type: string
 *                 description: 새 비밀번호
 *     responses:
 *       200:
 *         description: 비밀번호 재설정 성공
 *       404:
 *         description: 일치하는 정보 없음
 *       500:
 *         description: 서버 오류
 */
router.post('/find-password', authController.findPassword);

/**
 * @swagger
 * /api/auth/me:
 *   delete:
 *     summary: 회원탈퇴
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: 회원 탈퇴 성공
 *       404:
 *         description: 사용자를 찾을 수 없음
 *       500:
 *         description: 서버 오류
 */
router.delete('/me', authenticateJWT, authController.deleteMe);

/**
 * @swagger
 * /api/auth/check-token:
 *   get:
 *     summary: 자동로그인 토큰 유효성 확인
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: 토큰이 유효함
 *       401:
 *         description: 토큰이 유효하지 않음
 */
router.get('/check-token', authenticateJWT, (req, res) => {
    res.status(200).json({ message: '토큰이 유효합니다.', user: req.user });
});

module.exports = router;
