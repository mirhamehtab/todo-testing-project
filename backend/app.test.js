// Integration test: real HTTP requests against our Express app
const request = require("supertest");
const app = require("./app");

test("POST then GET returns the todo", async () => {
  const created = await request(app).post("/api/todos").send({ text: "Study JS" });
  expect(created.statusCode).toBe(201);

  const res = await request(app).get("/api/todos");
  expect(res.body[0].text).toBe("Study JS");
});

test("POST without text returns 400", async () => {
  const res = await request(app).post("/api/todos").send({});
  expect(res.statusCode).toBe(400);
});
