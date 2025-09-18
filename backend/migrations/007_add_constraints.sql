-- 007_add_constraints.sql
-- 데이터 무결성을 위한 제약조건 추가 마이그레이션
-- 실행 전에 데이터베이스 백업을 권장합니다.

-- user 테이블 제약조건
-- 이메일 형식 검증을 위한 CHECK 제약조건 (MariaDB 10.2.1+)
-- ALTER TABLE user ADD CONSTRAINT chk_user_email CHECK (user_email REGEXP '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

-- 비밀번호 길이 제약조건
ALTER TABLE user ADD CONSTRAINT chk_user_pw_length CHECK (LENGTH(user_pw) >= 6);

-- 닉네임 길이 제약조건
ALTER TABLE user ADD CONSTRAINT chk_user_nickname_length CHECK (LENGTH(user_nickname) >= 2 AND LENGTH(user_nickname) <= 100);

-- 전화번호 형식 제약조건
ALTER TABLE user ADD CONSTRAINT chk_phone_num CHECK (phone_num REGEXP '^[0-9-+() ]{10,20}$');

-- notice 테이블 제약조건
-- 제목 길이 제약조건
ALTER TABLE notice ADD CONSTRAINT chk_notice_title_length CHECK (LENGTH(title) <= 200);

-- 조회수 음수 방지
ALTER TABLE notice ADD CONSTRAINT chk_notice_views CHECK (views >= 0);

-- analysis 테이블 제약조건
-- 분석 점수 범위 제약조건
ALTER TABLE analysis ADD CONSTRAINT chk_analysis_score CHECK (analysis_score >= 0 AND analysis_score <= 100);

-- 분석 ID 길이 제약조건
ALTER TABLE analysis ADD CONSTRAINT chk_analysis_id_length CHECK (LENGTH(analysis_id) >= 1 AND LENGTH(analysis_id) <= 255);

-- 외래키 제약조건 확인
SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
WHERE TABLE_SCHEMA = DATABASE() 
AND REFERENCED_TABLE_NAME IS NOT NULL; 