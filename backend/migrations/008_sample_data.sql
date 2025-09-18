-- 008_sample_data.sql
-- 테스트용 샘플 데이터 삽입 마이그레이션
-- 실행 전에 데이터베이스 백업을 권장합니다.

-- 샘플 사용자 데이터 삽입 (이미 존재하는 경우 무시)
INSERT IGNORE INTO user (user_email, user_pw, user_nickname, batting_side, phone_num, profile_image_url) VALUES
('admin@golf.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '관리자', '우타', '010-1234-5678', 'assets/profile/admin.png'),
('user1@golf.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '골퍼1', '좌타', '010-2345-6789', 'assets/profile/profile1.png'),
('user2@golf.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '골퍼2', '우타', '010-3456-7890', 'assets/profile/profile2.png'),
('user3@golf.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '골퍼3', '좌타', '010-4567-8901', 'assets/profile/profile3.png');

-- 샘플 공지사항 데이터 삽입 (이미 존재하는 경우 무시)
INSERT IGNORE INTO notice (admin_email, title, content, views) VALUES
('admin@golf.com', '골프 분석 서비스 오픈 안내', '안녕하세요! 골프 스윙 분석 서비스가 정식 오픈되었습니다. 많은 이용 부탁드립니다.', 0),
('admin@golf.com', '시스템 점검 안내', '2024년 1월 15일 새벽 2시부터 4시까지 시스템 점검이 있을 예정입니다.', 0),
('admin@golf.com', '새로운 분석 기능 추가', '이번 업데이트에서 스윙 속도 분석 기능이 추가되었습니다.', 0);

-- 샘플 분석 결과 데이터 삽입 (이미 존재하는 경우 무시)
INSERT IGNORE INTO analysis (analysis_id, user_email, analysis_video, analysis_address, analysis_top, analysis_contact, analysis_result, analysis_score, analysis_score_url) VALUES
('analysis_001', 'user1@golf.com', '/videos/analysis_001.mp4', '/address/analysis_001.jpg', '/top/analysis_001.jpg', '/contact/analysis_001.jpg', '{"swing_speed": 120, "accuracy": 85}', 85.5, '/scores/analysis_001.png'),
('analysis_002', 'user1@golf.com', '/videos/analysis_002.mp4', '/address/analysis_002.jpg', '/top/analysis_002.jpg', '/contact/analysis_002.jpg', '{"swing_speed": 125, "accuracy": 90}', 90.2, '/scores/analysis_002.png'),
('analysis_003', 'user2@golf.com', '/videos/analysis_003.mp4', '/address/analysis_003.jpg', '/top/analysis_003.jpg', '/contact/analysis_003.jpg', '{"swing_speed": 115, "accuracy": 80}', 80.8, '/scores/analysis_003.png');

-- 데이터 삽입 확인
SELECT 'user' as table_name, COUNT(*) as count FROM user
UNION ALL
SELECT 'notice' as table_name, COUNT(*) as count FROM notice
UNION ALL
SELECT 'analysis' as table_name, COUNT(*) as count FROM analysis; 