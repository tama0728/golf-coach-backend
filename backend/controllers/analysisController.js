const { pool } = require('../models/database');

// 분석 결과 업로드
exports.uploadAnalysisResult = async (req, res) => {
    const { analysis_id, user_email, analysis_video_path, analysis_address_path, analysis_top_path, analysis_contact_path, analysis_result_json, analysis_score, analysis_score_url} = req.body;

    if (!user_email) {
        return res.status(400).json({ error: 'user_email이 필요합니다.' });
    }

    let conn;
    let query;
    try {
        conn = await pool.getConnection();
        query = 'INSERT INTO analysis (analysis_id, user_email, analysis_video, analysis_address, analysis_top, analysis_contact, analysis_result, analysis_score, analysis_score_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';

        const result = await conn.query(query, [analysis_id, user_email, analysis_video_path, analysis_address_path, analysis_top_path, analysis_contact_path, analysis_result_json, analysis_score, analysis_score_url]);

        if (result.affectedRows > 0) {
            return res.status(201).json({ message: '분석 결과가 성공적으로 업로드되었습니다.' });
        } else {
            return res.status(500).json({ error: '분석 결과 업로드에 실패했습니다.' });
        }
    } catch (err) {
        console.error('uploadAnalysisResult 에러:', err);
        return res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};

// 분석 결과 조회
exports.getAnalysisResults = async (req, res) => {
    const { user_email } = req.query;

    if (!user_email) {
        return res.status(400).json({ error: 'user_email이 필요합니다.' });
    }

    let conn;
    try {
        conn = await pool.getConnection();
        const query = 'SELECT analysis_id, analysis_date, analysis_score FROM analysis WHERE user_email = ? ORDER BY analysis_date DESC';
        const results = await conn.query(query, [user_email]);

        if (results.length > 0) {
            return res.status(200).json(results);
        } else {
            return res.status(404).json({ message: '분석 결과가 없습니다.' });
        }
    } catch (err) {
        console.error('getAnalysisResults 에러:', err);
        return res.status(500).json({ error: err.message });
    } finally {
        if (conn) await conn.release();
    }
};