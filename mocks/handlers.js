// mocks/handlers.js
import * as MSW from "msw";
const { rest } = MSW.default ?? MSW;
import users from "./data/users.json";

const API_BASE = process.env.FRONTEND_API_URL || "http://localhost:4000";

export const handlers = [
  rest.get(`${API_BASE}/health`, (_, res, ctx) => res(ctx.json({ ok: true }))),
  rest.get(`${API_BASE}/api/users`, (_, res, ctx) => res(ctx.json(users))),
  rest.get(`${API_BASE}/api/users/:id`, (req, res, ctx) => {
    const user = users.find((u) => u.id === req.params.id);
    if (!user) return res(ctx.status(404), ctx.json({ error: "not found" }));
    return res(ctx.json(user));
  }),
  rest.post(`${API_BASE}/api/auth/login`, async (req, res, ctx) => {
    const body = await req.json();
    const user = users.find((u) => u.email === body.email);
    if (!user)
      return res(ctx.status(401), ctx.json({ error: "invalid credentials" }));
    return res(ctx.json({ token: "mock-token", user }));
  }),
];
