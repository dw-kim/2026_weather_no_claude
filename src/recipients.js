const fs = require('fs');
const path = require('path');

const RECIPIENTS_FILE = path.join(__dirname, '..', 'config', 'recipients.json');

function loadRecipients() {
  const raw = fs.readFileSync(RECIPIENTS_FILE, 'utf-8');
  const list = JSON.parse(raw);

  if (!Array.isArray(list) || list.length === 0) {
    throw new Error(`수신자 목록이 비어 있습니다: ${RECIPIENTS_FILE}`);
  }

  return list;
}

module.exports = { loadRecipients };
