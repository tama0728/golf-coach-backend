exports.getVersion = async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query(
            'SELECT version FROM app_version ORDER BY updated_at DESC LIMIT 1'
        );
        if (rows.length === 0) return res.status(404).json({ error: 'not found' });
        res.json({ version: rows[0].version });
    } catch (err) {
        res.status(500).json({ error: err.message });
    } finally {
        if (conn) conn.release();
    }
};