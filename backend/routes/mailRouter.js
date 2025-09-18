// routes/mailRouter.js

const express = require('express');
const router = express.Router();
const mailController = require('../controllers/mailController');

/**
 * @swagger
 * /api/mail/test:
 *   post:
 *     summary: 테스트 메일 발송
 *     tags: [Mail]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - subject
 *               - text
 *             properties:
 *               email:
 *                 type: string
 *                 description: 수신자 이메일 주소
 *               subject:
 *                 type: string
 *                 description: 메일 제목
 *               text:
 *                 type: string
 *                 description: 메일 내용
 *     responses:
 *       200:
 *         description: 메일이 성공적으로 발송됨
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: 메일이 성공적으로 발송되었습니다.
 *       400:
 *         description: 이메일, 제목, 내용이 누락된 경우
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: 이메일, 제목, 내용이 필요합니다.
 *       500:
 *         description: 서버 오류(메일 발송 실패)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: 메일 발송에 실패했습니다.
 */
router.post('/test', mailController.test);

module.exports = router;