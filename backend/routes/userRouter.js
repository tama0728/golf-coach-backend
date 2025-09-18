// routes/userRouter.js

const express = require('express');
const router = express.Router();
const { authenticateJWT } = require('../middleware/auth');
const { deleteUserByToken, users, getMyProfile, updateProfileImage, updateBattingSide } = require('../controllers/userController');

/**
 * @swagger
 * /users:
 *   get:
 *     summary: 전체 사용자 조회
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: 사용자 목록 반환
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   user_email:
 *                     type: string
 *                     description: 사용자의 이메일
 *                   user_pw:
 *                     type: string
 *                     description: 사용자의 비밀번호
 *                   user_nickname:
 *                     type: string
 *                     description: 사용자의 닉네임
 *                   batting_side:
 *                     type: integer
 *                     description: 사용자의 선호 타격 방향
 *                   phone_num:
 *                     type: string
 *                     description: 사용자의 전화번호
 *       500:
 *         description: 서버 내부 오류
 */
router.get('/', users);

/**
 * @swagger
 * /users/me:
 *   delete:
 *     summary: 인증된 사용자 탈퇴
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: 사용자 탈퇴 성공
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: 성공 메시지
 *       400:
 *         description: 토큰에 user_email 없음
 *       404:
 *         description: 사용자를 찾을 수 없음
 *       500:
 *         description: 서버 내부 오류
 */
router.delete('/me', authenticateJWT, deleteUserByToken);

/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: 내 프로필 정보 조회
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: 프로필 정보 반환
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 user_email:
 *                   type: string
 *                   description: 사용자 이메일
 *                 user_nickname:
 *                   type: string
 *                   description: 사용자 닉네임
 *                 batting_side:
 *                   type: string
 *                   description: 타석 정보 (좌타/우타)
 *                 profile_image:
 *                   type: string
 *                   description: 프로필 이미지 URL
 *       400:
 *         description: user_email이 없음
 *       404:
 *         description: 사용자를 찾을 수 없음
 *       500:
 *         description: 서버 내부 오류
 */
router.get('/me', authenticateJWT, getMyProfile);

/**
 * @swagger
 * /users/me/batting-side:
 *   put:
 *     summary: 타석 정보 수정 (좌/우)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - batting_side
 *             properties:
 *               batting_side:
 *                 type: integer
 *                 enum: [0, 1]
 *
 *     responses:
 *       200:
 *         description: 타석 정보 수정 성공
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: 성공 메시지
 *                 batting_side:
 *                   type: string
 *                   description: 수정된 타석 정보
 *       400:
 *         description: 잘못된 타석 정보 (0 또는 1이 아님)
 *       401:
 *         description: 인증 정보 없음
 *       404:
 *         description: 사용자를 찾을 수 없음
 *       500:
 *         description: 서버 내부 오류
 */
router.put('/me/batting-side', authenticateJWT, updateBattingSide);

/**
 * @swagger
 * /users/me/profile-image:
 *   put:
 *     summary: 프로필 이미지 수정
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - profile_image_url
 *             properties:
 *               profile_image_url:
 *                 type: string
 *                 description: 새로운 프로필 이미지 URL
 *     responses:
 *       200:
 *         description: 프로필 이미지 수정 성공
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: 성공 메시지
 *                 profile_image_url:
 *                   type: string
 *                   description: 수정된 프로필 이미지 URL
 *       400:
 *         description: profile_image_url이 없음
 *       401:
 *         description: 인증 정보 없음
 *       404:
 *         description: 사용자를 찾을 수 없음
 *       500:
 *         description: 서버 내부 오류
 */
router.put('/me/profile-image', authenticateJWT, updateProfileImage);

module.exports = router;


