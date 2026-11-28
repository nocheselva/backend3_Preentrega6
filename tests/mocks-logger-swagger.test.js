import { expect } from 'chai';
import request from 'supertest';
import app from '../src/app.js';

describe('Mocks, Logger, Swagger y rutas inexistentes', () => {
  it('GET /api/mocks/users?qty=3 devuelve 200 y 3 usuarios', async () => {
    const res = await request(app).get('/api/mocks/users?qty=3');
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('ok', true);
    expect(res.body.data).to.be.an('array').with.lengthOf(3);
  });

  it('GET /api/mocks/users?qty=-1 devuelve 400 con INVALID_MOCK_QTY', async () => {
    const res = await request(app).get('/api/mocks/users?qty=-1');
    expect(res.status).to.equal(400);
    expect(res.body).to.have.property('ok', false);
    expect(res.body.error).to.have.property('code', 'INVALID_MOCK_QTY');
  });

  it('GET /api/logger-test responde 200 con ok: true', async () => {
    const res = await request(app).get('/api/logger-test');
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('ok', true);
    expect(res.body).to.have.property('message').that.is.a('string');
  });

  it('GET /api/docs carga la interfaz de Swagger (200)', async () => {
    const res = await request(app).get('/api/docs/');
    expect(res.status).to.equal(200);
    expect(res.text).to.include('Swagger UI');
  });

  it('Ruta inexistente devuelve 404 con ROUTE_NOT_FOUND', async () => {
    const res = await request(app).get('/api/ruta-que-no-existe');
    expect(res.status).to.equal(404);
    expect(res.body).to.have.property('ok', false);
    expect(res.body.error).to.have.property('code', 'ROUTE_NOT_FOUND');
  });
});