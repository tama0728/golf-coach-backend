const jwt = require('jsonwebtoken');

function authenticateJWT(req, res, next) {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ error: '토큰이 필요합니다.' });

    const token = authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ error: '토큰이 필요합니다.' });

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ error: '유효하지 않은 토큰입니다.' });
        req.user = decoded;
        // req.user = decoded; // 이메일 등 다른 정보가 필요하면 이렇게 저장
        next();
    });
}

module.exports = { authenticateJWT };
