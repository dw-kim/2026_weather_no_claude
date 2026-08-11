const fs = require('fs');
const path = require('path');

const LOG_DIR = path.join(__dirname, '..', 'logs');

function pad2(n) {
  return String(n).padStart(2, '0');
}

function currentLogFile(now = new Date()) {
  const yyyy = now.getFullYear();
  const mm = pad2(now.getMonth() + 1);
  return path.join(LOG_DIR, `${yyyy}-${mm}.log`);
}

function formatDateTime(now = new Date()) {
  const pad = pad2;
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

function sanitize(text) {
  return String(text).replace(/\r?\n/g, ' ').trim();
}

// 발송일자 / 받는사람메일 / 내용을 월별 로그 파일에 한 줄씩 기록 (log/YYYY-MM.log)
function logSentMail({ recipients, content, now = new Date() }) {
  fs.mkdirSync(LOG_DIR, { recursive: true });

  const sentAt = formatDateTime(now);
  const lines = recipients
    .map((recipient) => `${sentAt}\t${recipient}\t${sanitize(content)}`)
    .join('\n');

  fs.appendFileSync(currentLogFile(now), lines + '\n', 'utf-8');
}

module.exports = { logSentMail };
