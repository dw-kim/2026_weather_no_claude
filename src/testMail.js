require('dotenv').config();
const { sendAlertMail } = require('./mailer');
const { loadRecipients } = require('./recipients');
const logger = require('./logger');

async function main() {
  const recipients = loadRecipients();

  await sendAlertMail({
    recipients,
    subject: '[날씨 알림] 테스트 메일',
    text: 'toy_weather 서비스 메일 발송 테스트입니다.',
  });

  logger.info(`테스트 메일 발송 완료 -> ${recipients.join(', ')}`);
}

main().catch((err) => {
  logger.error('테스트 메일 발송 실패:', err.message);
  process.exit(1);
});
