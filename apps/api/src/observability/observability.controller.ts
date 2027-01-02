import { Controller, Get } from '@nestjs/common';

@Controller('observability')
export class ObservabilityController {
  constructor() {}

  @Get('/debug-sentry')
  getError() {
    throw new Error('My first Sentry error!');
  }
}
