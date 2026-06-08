import { Module } from '@nestjs/common';
import { BeneficiosModule } from './domain/beneficios/beneficios.module';

@Module({
  imports: [BeneficiosModule],
})
export class AppModule {}
