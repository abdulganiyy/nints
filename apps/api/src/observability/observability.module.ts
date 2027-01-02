import { Module } from '@nestjs/common';
import { ObservabilityController } from './observability.controller';

@Module({
  imports: [],
  controllers:[ObservabilityController],
  providers: [],
  exports: [],
})
export class ObservabilityModule {}
