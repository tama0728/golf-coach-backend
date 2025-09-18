// routes/analysisRouter.js

const express = require('express');
const router = express.Router();
const analysisController = require('../controllers/analysisController');

/**
 * @swagger
 * /api/analysis/upload:
 *   post:
 *     summary: 분석 결과 업로드
 *     tags: [Analysis]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_email
 *               - analysis_result_json
 *             properties:
 *               analysis_id:
 *                 type: string
 *                 description: 분석 ID
 *               user_email:
 *                 type: string
 *                 description: 사용자 이메일
 *               analysis_video_path:
 *                 type: string
 *                 description: 분석 비디오 파일 경로
 *               analysis_address_path:
 *                 type: string
 *                 description: 분석 주소 파일 경로
 *               analysis_top_path:
 *                 type: string
 *                 description: 분석 상의 파일 경로
 *               analysis_contact_path:
 *                 type: string
 *                 description: 분석 접촉 파일 경로
 *               analysis_result_json:
 *                 type: string
 *                 description: 분석 결과(JSON 문자열)
 *               analysis_score:
 *                 type: number
 *                 description: 분석 점수
 *               analysis_score_url:
 *                 type: string
 *                 description: 분석 점수 파일 경로
 *     responses:
 *       201:
 *         description: 분석 결과가 성공적으로 업로드됨
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: 분석 결과가 성공적으로 업로드되었습니다.
 *       400:
 *         description: 잘못된 요청 (필수값 누락 등)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: user_email과 analysis_result가 필요합니다.
 *       500:
 *         description: 서버 내부 오류
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: 분석 결과 업로드에 실패했습니다.
 */
router.post('/upload', analysisController.uploadAnalysisResult);

/**
 * @swagger
 * /api/analysis/results:
 *   get:
 *     summary: 분석 결과 조회
 *     tags: [Analysis]
 *     parameters:
 *       - in: query
 *         name: user_email
 *         required: true
 *         schema:
 *           type: string
 *         description: 사용자 이메일
 *     responses:
 *       200:
 *         description: 분석 결과 목록 반환
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   analysis_id:
 *                     type: string
 *                     description: 분석 ID
 *                   analysis_date:
 *                     type: string
 *                     description: 분석 날짜
 *                   analysis_score:
 *                     type: number
 *                     description: 분석 점수
 *       400:
 *         description: 잘못된 요청 (필수값 누락 등)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: user_email이 필요합니다.
 *       500:
 *         description: 서버 내부 오류
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: 분석 결과 조회에 실패했습니다.
 */
router.get('/results', analysisController.getAnalysisResults);

module.exports = router;