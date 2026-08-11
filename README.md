# toy_weather

기상청 초단기실황조회 API로 매시 정각 1분에 기온을 조회하고, 설정한 임계치를 초과하면 지정된 수신자에게 이메일을 발송하는 백그라운드 서비스입니다.

## 설정

1. 의존성 설치
   ```
   npm install
   ```

2. `.env.example`을 복사해 `.env` 생성 후 값 채우기
   ```
   copy .env.example .env
   ```
   - `KMA_SERVICE_KEY`: 공공데이터포털에서 발급받은 기상청 API 인증키 (Decoding 키)
   - `SMTP_*`, `MAIL_FROM`: 메일 발송용 SMTP 계정 정보

3. `config/config.json` 수정
   - `thresholdCelsius`: 알림 임계 온도
   - `location.nx`, `location.ny`: 기상청 격자 좌표 (기본값은 서울)
   - `mail.subject` / 본문: `src/job.js`의 `text` 부분에서 추후 수정

4. `config/recipients.json` 수정
   - 알림 받을 이메일 주소를 배열로 관리 (예시)
     ```json
     [
       "person1@example.com",
       "person2@example.com"
     ]
     ```
   - 수신자 추가/삭제 시 이 파일만 수정하면 됨 (재배포 시 서버 재시작 필요)

## 로컬 실행

```
npm start          # 매시 01분마다 상시 실행
npm run run:once   # 1회만 즉시 실행 (테스트용)
```

## PM2로 실행

```
npm install -g pm2
pm2 start ecosystem.config.js
pm2 save
pm2 logs toy-weather
```

## Windows 서비스로 등록 (pm2-installer)

PM2 자체는 서비스가 아니므로, `pm2-installer`를 이용해 Windows 서비스(Task Scheduler 기반)로 등록합니다.

```
git clone https://github.com/jessety/pm2-installer.git
cd pm2-installer
npm install
npm run configure   # PM2_HOME 등 설정
npm run setup       # Windows 서비스로 PM2 데몬 등록 (관리자 권한 PowerShell 필요)
```

설치 후:

```
cd d:\wemb\workspace\study\toy_weather
pm2 start ecosystem.config.js
pm2 save
```

이제 PM2 데몬이 Windows 서비스로 등록되어 재부팅 시에도 `pm2 save`로 저장된 프로세스 목록이 자동으로 복구됩니다.

## 참고

- 초단기실황조회는 매시 40분에 발표되므로, 실행 시각(HH:01) 기준으로 직전 정시(HH-1:00) 데이터를 조회합니다 (`src/kmaClient.js`).
- 이메일 본문 내용은 `src/job.js`의 TODO 부분에서 추후 확정합니다.
