-- 001_create_user_table.sql
-- 사용자 테이블 생성 마이그레이션
-- 실행 전에 데이터베이스 백업을 권장합니다.

-- user 테이블 생성
CREATE TABLE IF NOT EXISTS user (
    user_email VARCHAR(255) PRIMARY KEY,
    user_pw VARCHAR(255) NOT NULL,
    user_nickname VARCHAR(100) NOT NULL,
    batting_side VARCHAR(50) NOT NULL,
    phone_num VARCHAR(20) NOT NULL,
    profile_image_url VARCHAR(255) DEFAULT 'assets/profile/profile1.png',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 인덱스 생성
CREATE INDEX idx_user_email ON user(user_email);
CREATE INDEX idx_user_nickname ON user(user_nickname);

-- 테이블이 제대로 생성되었는지 확인
DESCRIBE user; 