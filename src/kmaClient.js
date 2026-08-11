const axios = require('axios');

const BASE_URL = 'https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getUltraSrtNcst';

function pad2(n) {
  return String(n).padStart(2, '0');
}

// 초단기실황은 매시 40분에 발표되므로, 실행 시각(HH:01) 기준 직전 정시(HH-1:00) 데이터를 조회한다.
function getObservationBaseDateTime(now = new Date()) {
  const d = new Date(now);
  d.setMinutes(0, 0, 0);
  d.setHours(d.getHours() - 1);

  const base_date = `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}`;
  const base_time = `${pad2(d.getHours())}00`;

  return { base_date, base_time };
}

// 초단기실황조회(getUltraSrtNcst)를 호출해 기온(T1H)을 반환한다.
async function fetchTemperature({ serviceKey, nx, ny, now = new Date() }) {
  const { base_date, base_time } = getObservationBaseDateTime(now);

  const { data } = await axios.get(BASE_URL, {
    params: {
      serviceKey,
      pageNo: 1,
      numOfRows: 100,
      dataType: 'JSON',
      base_date,
      base_time,
      nx,
      ny,
    },
    timeout: 10000,
  });

  const header = data?.response?.header;
  if (!header || header.resultCode !== '00') {
    throw new Error(`KMA API error: ${header?.resultCode} ${header?.resultMsg}`);
  }

  const items = data.response.body.items.item;
  const t1h = items.find((item) => item.category === 'T1H');
  if (!t1h) {
    throw new Error('T1H(기온) 항목을 응답에서 찾을 수 없습니다.');
  }

  return {
    temperature: Number(t1h.obsrValue),
    baseDate: base_date,
    baseTime: base_time,
  };
}

module.exports = { fetchTemperature, getObservationBaseDateTime };
