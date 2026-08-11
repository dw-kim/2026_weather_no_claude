require('dotenv').config();
const cron = require('node-cron');
const { sendAlertMail } = require('./mailer');
const { loadRecipients } = require('./recipients');
const logger = require('./logger');

async function tick() {
  try {
    const recipients = loadRecipients();
    await sendAlertMail({
      recipients,
      subject: '[날씨 알림] 분단위 테스트 메일',
      text: `toy_weather 스케줄 테스트 메일입니다. (${new Date().toLocaleString('ko-KR')})`,
    });
    logger.info(`테스트 메일 발송 완료 -> ${recipients.join(', ')}`);
  } catch (err) {
    logger.error('테스트 메일 발송 실패:', err.message);
  }
}

logger.info('1분마다 테스트 메일 발송을 시작합니다. (Ctrl+C로 종료)');
cron.schedule('* * * * *', tick, { timezone: 'Asia/Seoul' });
tick();
