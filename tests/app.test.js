const request = require("supertest");
const app = require("../index");
const { describe } = require("mocha");

describe("Testing app", () => {
  it('response from GET / should be 200 "OK', (done) => {
    request(app).get("/").expect(200).expect("OK").end(done);
  });
   it('response from GET /users/4 expects 200 {name: "Test"}', done => {
    request(app).get('/users/4').expect(200).expect({ name: 'Test' }).end(done);
  });
});
