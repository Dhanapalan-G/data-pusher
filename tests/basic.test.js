const request = require('supertest');
const express = require('express');
const app = express();
app.use(express.json());
app.get('/ping', (req,res)=>res.json({ok:true}));
test('ping', async ()=> {
  const res = await request(app).get('/ping');
  expect(res.statusCode).toBe(200);
  expect(res.body.ok).toBe(true);
});
