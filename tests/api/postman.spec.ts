import { expect, test } from '@playwright/test';
import newman, { type NewmanRunSummary } from 'newman';
import path from 'node:path';

test('Restful-Booker Postman API collection passes', async () => {
  const username = process.env.RESTFUL_BOOKER_USERNAME;
  const password = process.env.RESTFUL_BOOKER_PASSWORD;

  if (!username || !password) {
    throw new Error(
      'Set RESTFUL_BOOKER_USERNAME and RESTFUL_BOOKER_PASSWORD before running the API tests.',
    );
  }

  const basicAuth = Buffer.from(`${username}:${password}`).toString('base64');
  const summary = await new Promise<NewmanRunSummary>((resolve, reject) => {
    newman.run(
      {
        collection: path.resolve(process.cwd(), 'postman', 'collection.json'),
        envVar: [
          {
            key: 'baseUrl',
            value:
              process.env.RESTFUL_BOOKER_BASE_URL ??
              'https://restful-booker.herokuapp.com',
          },
          { key: 'username', value: username },
          { key: 'password', value: password },
          { key: 'basic_auth_083a', value: basicAuth },
        ],
        reporters: ['cli'],
        timeoutRequest: 30_000,
      },
      (error, runSummary) => {
        if (error) {
          reject(error);
        } else if (!runSummary) {
          reject(new Error('Newman completed without returning a run summary.'));
        } else {
          resolve(runSummary);
        }
      },
    );
  });

  expect(summary.run.failures, 'Newman reported failed collection assertions').toHaveLength(0);
});
