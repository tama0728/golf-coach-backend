-- 005_add_timestamps_to_tables.sql
-- 기존 테이블들에 타임스탬프 컬럼 추가 마이그레이션
-- 실행 전에 데이터베이스 백업을 권장합니다.

-- user 테이블에 타임스탬프 추가 (없는 경우에만)
SET @sql = (SELECT IF(
    (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
     WHERE TABLE_SCHEMA = DATABASE() 
     AND TABLE_NAME = 'user' 
     AND COLUMN_NAME = 'created_at') = 0,
    'ALTER TABLE user ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
    'SELECT "user 테이블의 created_at 컬럼이 이미 존재합니다." as message'
));
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql = (SELECT IF(
    (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
     WHERE TABLE_SCHEMA = DATABASE() 
     AND TABLE_NAME = 'user' 
     AND COLUMN_NAME = 'updated_at') = 0,
    'ALTER TABLE user ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP',
    'SELECT "user 테이블의 updated_at 컬럼이 이미 존재합니다." as message'
));
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- notice 테이블에 타임스탬프 추가 (없는 경우에만)
SET @sql = (SELECT IF(
    (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
     WHERE TABLE_SCHEMA = DATABASE() 
     AND TABLE_NAME = 'notice' 
     AND COLUMN_NAME = 'updated_at') = 0,
    'ALTER TABLE notice ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP',
    'SELECT "notice 테이블의 updated_at 컬럼이 이미 존재합니다." as message'
));
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- analysis 테이블에 타임스탬프 추가 (없는 경우에만)
SET @sql = (SELECT IF(
    (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
     WHERE TABLE_SCHEMA = DATABASE() 
     AND TABLE_NAME = 'analysis' 
     AND COLUMN_NAME = 'created_at') = 0,
    'ALTER TABLE analysis ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
    'SELECT "analysis 테이블의 created_at 컬럼이 이미 존재합니다." as message'
));
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql = (SELECT IF(
    (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
     WHERE TABLE_SCHEMA = DATABASE() 
     AND TABLE_NAME = 'analysis' 
     AND COLUMN_NAME = 'updated_at') = 0,
    'ALTER TABLE analysis ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP',
    'SELECT "analysis 테이블의 updated_at 컬럼이 이미 존재합니다." as message'
));
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 테이블 구조 확인
DESCRIBE user;
DESCRIBE notice;
DESCRIBE analysis; 