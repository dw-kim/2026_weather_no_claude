require('dotenv').config();
const cron = require('node-cron');
const config = require('../config/config.json');
const { runCheck } = require('./job');
const logger = require('./logger');

async function tick() {
  try {
    await runCheck(config);
  } catch (err) {
    logger.error('기온 체크 작업 실패:', err.message);
  }
}

if (process.argv.includes('--once')) {
  tick();
} else {
  logger.info(`스케줄 등록: "${config.cron}"`);
  cron.schedule(config.cron, tick, { timezone: 'Asia/Seoul' });
  logger.info('날씨 알림 서비스가 시작되었습니다.');
}
