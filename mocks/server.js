// mocks/server.js
import * as MSWNode from "msw/node";
const { setupServer } = MSWNode.default ?? MSWNode;
import { handlers } from "./handlers.js"; // mantenha .js

export const server = setupServer(...handlers);
