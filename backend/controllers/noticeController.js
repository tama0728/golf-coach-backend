const { Notice } = require('../models/database');

function toKSTISOString(date) {
  if (!date) return null;
  // UTC 기준에서 9시간 더하기
  const kst = new Date(date.getTime() + 9 * 60 * 60 * 1000);
  // yyyy-MM-ddTHH:mm:ss+09:00 형태로 반환
  return kst.toISOString().replace('Z', '+09:00');
}

exports.getNoticeList = async (req, res) => {
  try {
    const notices = await Notice.findAll({
      attributes: ['notice_id', 'title', 'created_at'],
      order: [['created_at', 'DESC']]
    });
    // created_at을 KST ISO 문자열로 변환
    const result = notices.map(n => ({
      notice_id: n.notice_id,
      title: n.title,
      created_at: toKSTISOString(n.created_at)
    }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: '공지사항 리스트 조회 실패' });
  }
};

exports.getNoticeDetail = async (req, res) => {
  try {
    const notice = await Notice.findOne({
      where: { notice_id: req.params.id }
    });
    if (!notice) {
      return res.status(404).json({ message: '공지사항이 존재하지 않습니다' });
    }
    // 조회수 증가
    await Notice.update(
      { views: (notice.views || 0) + 1 },
      { where: { notice_id: req.params.id } }
    );
    // 최신 데이터로 반환
    const updatedNotice = await Notice.findOne({
      where: { notice_id: req.params.id }
    });
    // created_at을 KST ISO 문자열로 변환
    const result = {
      ...updatedNotice.toJSON(),
      created_at: toKSTISOString(updatedNotice.created_at)
    };
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: '공지사항 상세 조회 실패' });
  }
}; 