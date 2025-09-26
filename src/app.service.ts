import { Injectable } from '@nestjs/common';
import * as Sentry from '@sentry/nestjs';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  async debugSentry() {
    await Sentry.startSpan({ op: 'test', name: 'test' }, async () => {
      console.log('doing some work');
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('done');

      await Sentry.startSpan({ op: 'test', name: 'test-child' }, async () => {
        console.log('Some more work');
        await new Promise((resolve) => setTimeout(resolve, 1000));
        console.log('done');
      });
    });
  }
}
