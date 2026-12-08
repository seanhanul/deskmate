# DeskMate

Google 캘린더, Google Tasks, Notion을 한 화면에 모아 보는 윈도우 바탕화면 위젯입니다.

- 홈페이지: https://seanhanul.github.io/deskmate/
- 다운로드: [Releases](https://github.com/seanhanul/deskmate/releases/latest)
- 개인정보처리방침: https://seanhanul.github.io/deskmate/privacy.html

## 기능

- 오늘: 날씨, D-day, 퇴근까지 남은 시간, 오늘 일정, 할 일을 한 화면에
- 달력: Google 캘린더 월간 보기, 날짜 팝업에서 일정과 할 일 추가
- 집중: 뽀모도로 타이머와 7일 집중 기록
- 노션: 원하는 페이지나 데이터베이스를 탭으로 연결
- 메모, D-day, 미니 모드, 다크 모드, 테마 색

## 개발

```bash
npm install
npm start          # 실행
npm run dist       # 윈도우용 빌드
```

배포판에 내장할 Google OAuth 클라이언트는 저장소에 올리지 않는 `oauth.json`에 넣습니다.

```json
{ "clientId": "xxxx.apps.googleusercontent.com", "clientSecret": "GOCSPX-..." }
```

## 라이선스

MIT
