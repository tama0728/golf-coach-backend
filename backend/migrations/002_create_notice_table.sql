-- 002_create_notice_table.sql
-- 공지사항 테이블 생성 마이그레이션
-- 실행 전에 데이터베이스 백업을 권장합니다.

-- notice 테이블 생성
CREATE TABLE IF NOT EXISTS notice (
    notice_id INT AUTO_INCREMENT PRIMARY KEY,
    admin_email VARCHAR(50),
    title VARCHAR(200),
    content TEXT,
    views INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 인덱스 생성
CREATE INDEX idx_notice_created_at ON notice(created_at);
CREATE INDEX idx_notice_views ON notice(views);

-- 테이블이 제대로 생성되었는지 확인
DESCRIBE notice; 