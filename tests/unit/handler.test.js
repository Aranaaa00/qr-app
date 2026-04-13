// Mocha test for the /qr endpoint
// Tests both happy path and error case
const chai = require('chai');
const chaiHttp = require('chai-http');
const express = require('express');
const qrRouter = require('../../src/api/handler');

const expect = chai.expect;
chai.use(chaiHttp);

// Create an Express app for testing
const app = express();
app.use(express.json());
app.use(qrRouter);

describe('POST /qr', () => {
  it('should return a QR code for valid text (happy path)', async () => {
    const res = await chai.request(app)
      .post('/handler')
      .send({ text: 'Hello, world!' });
    expect(res).to.have.status(200);
    expect(res.body.success).to.be.true;
    expect(res.body.data).to.have.property('handler');
    expect(res.body.error).to.be.null;
  });

  it('should return error for missing text (error case)', async () => {
    const res = await chai.request(app)
      .post('/handler')
      .send({});
    expect(res).to.have.status(400);
    expect(res.body.success).to.be.false;
    expect(res.body.data).to.be.null;
    expect(res.body.error).to.be.a('string');
  });

  it('should return error for empty text', async () => {
    const res = await chai.request(app)
      .post('/handler')
      .send({ text: '' });
    expect(res).to.have.status(400);
    expect(res.body.success).to.be.false;
    expect(res.body.data).to.be.null;
    expect(res.body.error).to.be.a('string');
  });
});
