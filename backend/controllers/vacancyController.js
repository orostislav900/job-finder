const axios = require('axios');

const HH_API = 'https://api.hh.ru';

const getBrowserHeaders = (req) => {
  const userAgent = req.headers['user-agent'] || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

  return {
    'User-Agent': userAgent,
    Accept: req.headers.accept || 'application/json',
    'Accept-Language': req.headers['accept-language'] || 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
    Referer: req.headers.referer || 'https://hh.ru/',
    Origin: 'https://hh.ru',
    'X-Requested-With': 'XMLHttpRequest',
    Connection: 'keep-alive'
  };
};

const proxyToHh = async (req, res) => {
  try {
    const response = await axios.get(`${HH_API}${req.originalUrl.replace('/api', '')}`, {
      headers: getBrowserHeaders(req),
      params: req.query,
      responseType: 'json'
    });

    return res.status(response.status).json(response.data);
  } catch (error) {
    const status = error.response?.status || 502;
    const data = error.response?.data || { error: 'Ошибка проксирования запроса к HH.ru' };

    console.error('HH proxy error:', error.message);
    return res.status(status).json(data);
  }
};

const searchVacancies = async (req, res) => {
  return proxyToHh(req, res);
};

const getVacancyById = async (req, res) => {
  return proxyToHh(req, res);
};

const getAreas = async (req, res) => {
  return proxyToHh(req, res);
};

module.exports = { searchVacancies, getVacancyById, getAreas };