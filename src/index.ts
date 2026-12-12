import { createMcpHandler } from "agents/mcp/server";
import { McpServer } from "@modelcontextprotocol/server";
import { registerCoreTools } from "./tools/core";

export interface Env {
  CLOUDFLARE_API_TOKEN?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
}

function createServer(): McpServer {
  const server = new McpServer({ name: "central-mcp", version: "0.1.0" });
  registerCoreTools(server);
  return server;
}

const mcp = createMcpHandler(createServer, { route: "/mcp" });

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/mcp") return mcp(request, env, ctx);
    if (pathname === "/") return new Response("central-mcp online. Endpoint MCP: /mcp", { status: 200 });
    return new Response("Not found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;
