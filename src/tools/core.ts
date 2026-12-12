import type { McpServer } from "@modelcontextprotocol/server";

export function registerCoreTools(server: McpServer): void {
  server.registerTool(
    "ping",
    { description: "Verifica se a Central MCP está respondendo. Não acessa nenhum serviço externo." },
    async () => ({
      content: [{ type: "text", text: `pong ${new Date().toISOString()}` }],
    }),
  );

  server.registerTool(
    "server_status",
    { description: "Mostra quais integrações já estão habilitadas nesta Central MCP." },
    async () => ({
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              version: "0.1.0",
              integrations: { cloudflare: "pendente", googleOAuth: "pendente", searchConsole: "pendente", googleCloud: "pendente" },
            },
            null,
            2,
          ),
        },
      ],
    }),
  );
}
