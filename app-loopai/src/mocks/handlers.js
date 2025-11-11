import { rest } from "msw";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:4000";

export const handlers = [
  rest.get(`${API_BASE}/health`, (_, res, ctx) => res(ctx.json({ ok: true }))),
  rest.get(`${API_BASE}/api/users`, (_, res, ctx) =>
    res(
      ctx.json([
        { id: "u1", email: "dev@example.com", name: "Dev User" },
        { id: "u2", email: "alice@example.com", name: "Alice" },
      ])
    )
  ),
  rest.post(`${API_BASE}/api/auth/login`, async (req, res, ctx) => {
    const { email } = await req.json();
    if (email === "dev@example.com")
      return res(
        ctx.json({
          token: "mock-token",
          user: { id: "u1", email, name: "Dev User" },
        })
      );
    return res(ctx.status(401), ctx.json({ error: "invalid credentials" }));
  }),
];
