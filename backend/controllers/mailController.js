const mailer = require('../models/mail');
const { body, validationResult } = require('express-validator');

// 메일 발송 validation 미들웨어
exports.validateSendMail = [
    body('email').isEmail().withMessage('유효한 이메일을 입력하세요.'),
    body('subject').notEmpty().withMessage('제목을 입력하세요.'),
    body('text').notEmpty().withMessage('내용을 입력하세요.')
];

exports.test = (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, subject, text } = req.body;
    let emailParam = {
        toEmail: email,
        subject: subject,
        text: text
    };

    try {
        mailer.sendGmail(emailParam);
    } catch (error) {
        console.error("메일 발송 실패:", error);
        return res.status(500).json({ error: "메일 발송에 실패했습니다." });
    }
    res.status(200).json({ message: "메일이 성공적으로 발송되었습니다." });
};
