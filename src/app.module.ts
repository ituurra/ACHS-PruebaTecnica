import { Module } from '@nestjs/common';
import { BeneficiosModule } from './domain/beneficios/beneficios.module';
import { BeneficiosController } from './domain/beneficios/beneficios.controller';
import { BeneficiosService } from './domain/beneficios/beneficios.service';

@Module({
  imports: [BeneficiosModule],
  controllers: [BeneficiosController],
  providers: [BeneficiosService],
})
export class AppModule {}
