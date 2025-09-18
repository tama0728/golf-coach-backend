-- 004_add_user_profile_image.sql
-- 프로필 이미지 컬럼 추가 마이그레이션
-- 실행 전에 데이터베이스 백업을 권장합니다.

-- profile_image_url 컬럼이 존재하지 않는 경우에만 추가
SET @sql = (SELECT IF(
    (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
     WHERE TABLE_SCHEMA = DATABASE() 
     AND TABLE_NAME = 'user' 
     AND COLUMN_NAME = 'profile_image_url') = 0,
    'ALTER TABLE user ADD COLUMN profile_image_url VARCHAR(255) DEFAULT "assets/profile/profile1.png"',
    'SELECT "profile_image_url 컬럼이 이미 존재합니다." as message'
));
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 기존 사용자들에게 기본 프로필 이미지 설정 (필요시에만 실행)
UPDATE user 
SET profile_image_url = 'assets/profile/profile1.png' 
WHERE profile_image_url IS NULL;

-- 컬럼이 제대로 추가되었는지 확인
DESCRIBE user; 