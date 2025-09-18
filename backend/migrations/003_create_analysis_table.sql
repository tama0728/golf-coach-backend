-- 003_create_analysis_table.sql
-- 분석 결과 테이블 생성 마이그레이션
-- 실행 전에 데이터베이스 백업을 권장합니다.

-- analysis 테이블 생성
CREATE TABLE IF NOT EXISTS analysis (
    analysis_id VARCHAR(255) PRIMARY KEY,
    user_email VARCHAR(255) NOT NULL,
    analysis_video VARCHAR(255),
    analysis_address VARCHAR(255),
    analysis_top VARCHAR(255),
    analysis_contact VARCHAR(255),
    analysis_result TEXT,
    analysis_score DECIMAL(5,2),
    analysis_score_url VARCHAR(255),
    analysis_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_email) REFERENCES user(user_email) ON DELETE CASCADE
);

-- 인덱스 생성
CREATE INDEX idx_analysis_user_email ON analysis(user_email);
CREATE INDEX idx_analysis_date ON analysis(analysis_date);
CREATE INDEX idx_analysis_score ON analysis(analysis_score);

-- 테이블이 제대로 생성되었는지 확인
DESCRIBE analysis; 