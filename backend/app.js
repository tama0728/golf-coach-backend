require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');

const authRoutes = require('./routes/authRoute');
const userRoutes = require('./routes/userRouter');
const mailRoutes = require('./routes/mailRouter');
const analysisRoutes = require('./routes/analysisRouter');
const noticeRoutes = require('./routes/noticeRouter');

app.use(cors());

app.use(express.json());
// app.use(cors());
app.use('/api/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/api/mail', mailRoutes);
app.use('/api/analysis', analysisRoutes);
app.use('/notice', noticeRoutes);

const { swaggerUi, specs} = require('./swagger/swagger');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });

app.set("port", process.env.PORT || 3000); // 포트 설정
app.set("host", process.env.HOST || "0.0.0.0"); // 아이피 설정

// 루트 접속시 아이피 출력
app.get("/", function (req, res) {
  res.send("접속된 아이피: " + req.ip);
});

// 서버 동작중인 표시
let server = app.listen(app.get("port"), app.get("host"), () =>
    console.log(
        "Server is running on : http://" + app.get("host") + ":" + app.get("port")
    )
);

const { pool } = require('./models/database');

app.get('/api/version', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query('SELECT version FROM app_version ORDER BY updated_at DESC LIMIT 1');
    const version = rows.length > 0 ? rows[0].version : 'unknown';
    res.json({ version });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) conn.release();
  }
});

// SIGINT 이벤트 핸들러
process.on('SIGINT', () => {
  server.close()
  console.log('서버가 종료되었습니다.');
  pool.end(err => {
    if (err) {
      console.error('DB 연결 종료 중 오류 발생:', err);
      process.exit(1);
    } else {
      console.log('DB 연결이 정상적으로 종료되었습니다.');
    }
    process.exit(0); // 프로세스 종료
  });
});