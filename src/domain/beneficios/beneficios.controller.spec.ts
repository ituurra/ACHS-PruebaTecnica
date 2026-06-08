import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../../app.module';

describe('BeneficiosController', () => {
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

  it('debe exponer endpoint POST de cálculo', () => {
    return request(app.getHttpServer())
      .post('/beneficios/incapacidad-permanente/calcular')
      .send({
        sbm: 1_000_000,
        grado: 45,
        granInvalidez: false,
      })
      .expect(201)
      .expect({
        tipoBeneficio: 'PENSION_PARCIAL',
        monto: 300_000,
        periodicidad: 'MENSUAL',
      });
  });

  it('debe retornar error si sbm <= 0', () => {
    return request(app.getHttpServer())
      .post('/beneficios/incapacidad-permanente/calcular')
      .send({ sbm: 0, grado: 50 })
      .expect(400);
  });

  it('debe retornar error si grado < 0', () => {
    return request(app.getHttpServer())
      .post('/beneficios/incapacidad-permanente/calcular')
      .send({ sbm: 1_000_000, grado: -1 })
      .expect(400);
  });

  it('debe retornar error si grado > 100', () => {
    return request(app.getHttpServer())
      .post('/beneficios/incapacidad-permanente/calcular')
      .send({ sbm: 1_000_000, grado: 101 })
      .expect(400);
  });

  it('debe validar request inválido', () => {
    return request(app.getHttpServer())
      .post('/beneficios/incapacidad-permanente/calcular')
      .send({ sbm: 'invalido', grado: 50 })
      .expect(400);
  });
});
