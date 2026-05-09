import { INestApplication } from '@nestjs/common';

export function setupCors(app: INestApplication) {
  const whitelist = (process.env.CORS_WHITELIST ?? '')
    .split(',')
    .map((domain) => domain.trim())
    .filter(Boolean);

  app.enableCors({
    origin: (
      origin: string | undefined,
      callback: (err: Error | null, allow?: boolean) => void,
    ) => {
      if (!origin || whitelist.length === 0 || whitelist.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`CORS blocked for origin: ${origin}`), false);
    },
  });
}
