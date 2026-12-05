import pinoHttp from 'pino-http';

export const logger = pinoHttp({
  redact: ['req.headers.cookie', 'res.headers["set-cookie"]'],
});
