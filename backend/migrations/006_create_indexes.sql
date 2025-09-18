-- 006_create_indexes.sql
-- 성능 향상을 위한 인덱스 생성 마이그레이션
-- 실행 전에 데이터베이스 백업을 권장합니다.

-- user 테이블 인덱스 (이미 존재하는 경우 무시)
CREATE INDEX IF NOT EXISTS idx_user_email ON user(user_email);
CREATE INDEX IF NOT EXISTS idx_user_nickname ON user(user_nickname);
CREATE INDEX IF NOT EXISTS idx_user_created_at ON user(created_at);

-- notice 테이블 인덱스 (이미 존재하는 경우 무시)
CREATE INDEX IF NOT EXISTS idx_notice_created_at ON notice(created_at);
CREATE INDEX IF NOT EXISTS idx_notice_views ON notice(views);
CREATE INDEX IF NOT EXISTS idx_notice_admin_email ON notice(admin_email);

-- analysis 테이블 인덱스 (이미 존재하는 경우 무시)
CREATE INDEX IF NOT EXISTS idx_analysis_user_email ON analysis(user_email);
CREATE INDEX IF NOT EXISTS idx_analysis_date ON analysis(analysis_date);
CREATE INDEX IF NOT EXISTS idx_analysis_score ON analysis(analysis_score);
CREATE INDEX IF NOT EXISTS idx_analysis_created_at ON analysis(created_at);

-- 복합 인덱스 (성능 최적화)
CREATE INDEX IF NOT EXISTS idx_analysis_user_date ON analysis(user_email, analysis_date);
CREATE INDEX IF NOT EXISTS idx_notice_admin_created ON notice(admin_email, created_at);

-- 인덱스 생성 확인
SHOW INDEX FROM user;
SHOW INDEX FROM notice;
SHOW INDEX FROM analysis; 