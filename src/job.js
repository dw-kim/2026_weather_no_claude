const { fetchTemperature } = require('./kmaClient');
const { sendAlertMail } = require('./mailer');
const { loadRecipients } = require('./recipients');
const logger = require('./logger');

async function runCheck(config) {
  const { thresholdCelsius, location, mail } = config;
  const recipients = loadRecipients();

  const { temperature, baseDate, baseTime } = await fetchTemperature({
    serviceKey: process.env.KMA_SERVICE_KEY,
    nx: location.nx,
    ny: location.ny,
  });

  logger.info(`[${location.name}] 기준시각 ${baseDate} ${baseTime} 기온: ${temperature}℃ (임계치: ${thresholdCelsius}℃)`);

  if (temperature <= thresholdCelsius) {
    return { sent: false, temperature };
  }

  // TODO: 이메일 본문 내용은 추후 작성 예정
  const text = `[${location.name}] 기온이 임계치를 초과했습니다.\n기준시각: ${baseDate} ${baseTime}\n현재 기온: ${temperature}℃\n임계치: ${thresholdCelsius}℃`;

  await sendAlertMail({
    recipients,
    subject: mail.subject,
    text,
  });

  logger.info(`임계치 초과 메일 발송 완료 -> ${recipients.join(', ')}`);

  return { sent: true, temperature };
}

module.exports = { runCheck };
