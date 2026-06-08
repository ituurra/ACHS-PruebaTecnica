import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Beneficios API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
      }),
    );
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('POST /beneficios/incapacidad-permanente/calcular', () => {
    return request(app.getHttpServer())
      .post('/beneficios/incapacidad-permanente/calcular')
      .send({
        sbm: 1_000_000,
        grado: 70,
        granInvalidez: true,
      })
      .expect(201)
      .expect({
        tipoBeneficio: 'PENSION_TOTAL',
        monto: 1_000_000,
        periodicidad: 'MENSUAL',
      });
  });
});
