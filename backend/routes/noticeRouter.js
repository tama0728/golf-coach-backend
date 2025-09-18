const express = require('express');
const router = express.Router();
const noticeController = require('../controllers/noticeController');

router.get('/list', noticeController.getNoticeList); // 공지사항 리스트
router.get('/:id', noticeController.getNoticeDetail); // 공지사항 상세

module.exports = router; 