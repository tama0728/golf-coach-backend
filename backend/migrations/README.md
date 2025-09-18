# 데이터베이스 마이그레이션 가이드

이 폴더에는 골프 분석 서비스의 데이터베이스 스키마를 관리하는 마이그레이션 파일들이 포함되어 있습니다.

## 마이그레이션 파일 목록

### 1. 기본 테이블 생성
- `001_create_user_table.sql` - 사용자 테이블 생성
- `002_create_notice_table.sql` - 공지사항 테이블 생성  
- `003_create_analysis_table.sql` - 분석 결과 테이블 생성

### 2. 스키마 업데이트
- `004_add_user_profile_image.sql` - 사용자 프로필 이미지 컬럼 추가
- `005_add_timestamps_to_tables.sql` - 타임스탬프 컬럼 추가

### 3. 성능 최적화
- `006_create_indexes.sql` - 인덱스 생성
- `007_add_constraints.sql` - 데이터 무결성 제약조건 추가

### 4. 테스트 데이터
- `008_sample_data.sql` - 샘플 데이터 삽입

## 실행 순서

**중요: 마이그레이션은 반드시 순서대로 실행해야 합니다!**

```bash
# 1. 데이터베이스 백업 (권장)
mysqldump -u [username] -p [database_name] > backup_before_migration.sql

# 2. 마이그레이션 실행
mysql -u [username] -p [database_name] < migrations/001_create_user_table.sql
mysql -u [username] -p [database_name] < migrations/002_create_notice_table.sql
mysql -u [username] -p [database_name] < migrations/003_create_analysis_table.sql
mysql -u [username] -p [database_name] < migrations/004_add_user_profile_image.sql
mysql -u [username] -p [database_name] < migrations/005_add_timestamps_to_tables.sql
mysql -u [username] -p [database_name] < migrations/006_create_indexes.sql
mysql -u [username] -p [database_name] < migrations/007_add_constraints.sql

# 3. 샘플 데이터 삽입 (선택사항)
mysql -u [username] -p [database_name] < migrations/008_sample_data.sql
```

## 자동화 스크립트

### Windows (PowerShell)
```powershell
# migrations/run_migrations.ps1
$database = "your_database_name"
$username = "your_username"

$migrations = @(
    "001_create_user_table.sql",
    "002_create_notice_table.sql", 
    "003_create_analysis_table.sql",
    "004_add_user_profile_image.sql",
    "005_add_timestamps_to_tables.sql",
    "006_create_indexes.sql",
    "007_add_constraints.sql",
    "008_sample_data.sql"
)

foreach ($migration in $migrations) {
    Write-Host "실행 중: $migration"
    mysql -u $username -p $database < "migrations/$migration"
    if ($LASTEXITCODE -eq 0) {
        Write-Host "성공: $migration" -ForegroundColor Green
    } else {
        Write-Host "실패: $migration" -ForegroundColor Red
        exit 1
    }
}
```

### Linux/Mac (Bash)
```bash
#!/bin/bash
# migrations/run_migrations.sh

DATABASE="your_database_name"
USERNAME="your_username"

migrations=(
    "001_create_user_table.sql"
    "002_create_notice_table.sql"
    "003_create_analysis_table.sql"
    "004_add_user_profile_image.sql"
    "005_add_timestamps_to_tables.sql"
    "006_create_indexes.sql"
    "007_add_constraints.sql"
    "008_sample_data.sql"
)

for migration in "${migrations[@]}"; do
    echo "실행 중: $migration"
    mysql -u "$USERNAME" -p "$DATABASE" < "migrations/$migration"
    if [ $? -eq 0 ]; then
        echo "성공: $migration"
    else
        echo "실패: $migration"
        exit 1
    fi
done
```

## 주의사항

1. **백업 필수**: 마이그레이션 실행 전 반드시 데이터베이스 백업을 수행하세요.
2. **순서 준수**: 마이그레이션 파일은 번호 순서대로 실행해야 합니다.
3. **환경 확인**: 개발/스테이징 환경에서 먼저 테스트 후 프로덕션에 적용하세요.
4. **권한 확인**: 데이터베이스 사용자가 테이블 생성/수정 권한을 가지고 있는지 확인하세요.

## 문제 해결

### 일반적인 오류들

1. **테이블이 이미 존재함**
   - `IF NOT EXISTS` 구문이 포함되어 있어 안전합니다.

2. **컬럼이 이미 존재함**
   - 동적 SQL을 사용하여 컬럼 존재 여부를 확인 후 추가합니다.

3. **외래키 제약조건 오류**
   - 테이블 생성 순서를 확인하세요 (user → analysis).

### 롤백 방법

마이그레이션 실행 후 문제가 발생한 경우:

```sql
-- 특정 테이블 삭제 (주의: 데이터 손실)
DROP TABLE IF EXISTS analysis;
DROP TABLE IF EXISTS notice;
DROP TABLE IF EXISTS user;

-- 백업에서 복원
mysql -u [username] -p [database_name] < backup_before_migration.sql
```

## 데이터베이스 스키마 개요

### user 테이블
- 사용자 기본 정보 (이메일, 비밀번호, 닉네임, 타석, 전화번호, 프로필 이미지)
- 인덱스: 이메일, 닉네임, 생성일

### notice 테이블  
- 공지사항 정보 (제목, 내용, 작성자, 조회수)
- 인덱스: 생성일, 조회수, 작성자

### analysis 테이블
- 골프 스윙 분석 결과 (비디오, 이미지, 점수, 결과 JSON)
- 외래키: user_email → user(user_email)
- 인덱스: 사용자, 날짜, 점수

## 추가 정보

- **데이터베이스 엔진**: MariaDB/MySQL
- **문자셋**: UTF-8
- **인덱스**: 성능 최적화를 위한 복합 인덱스 포함
- **제약조건**: 데이터 무결성을 위한 CHECK 제약조건 포함 