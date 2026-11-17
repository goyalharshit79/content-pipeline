# Part 3 — promised technical breakdown

This is the next-part outline, not a rendered third reel. Parts 1 and 2 now explicitly establish the MCP connection; Part 2 ends by promising this deeper explanation.

Keep the same receipt as the input and one source-backed tool call as the payoff. Start with “How does an AI chat actually read my spending?” and immediately follow a question into `search_transactions`. Keep this as a technical follow-up for viewers who watched the product demo, not a separate feature list.

1. **Stack and data path:** React/Vite frontend; FastAPI backend; Supabase transactions; Gemini through Vertex AI for email extraction and categorization. Follow the receipt into its category and saved transaction. Source: client/package.json, server/services/pipeline.py, server/core/database.py, server/ai/vertex.py.
2. **MCP interface:** FastMCP exposes `search_transactions`, `get_dashboard`, and `get_spending_by_category`; the hosted streamable-HTTP app is mounted at `/mcp`. The AI client invokes a tool; that tool queries the saved expenses. Source: server/mcp_server.py, server/main.py.
3. **Authentication:** show client connection and OAuth consent conceptually, then the verified user context used by the MCP tools. Explain the distinction between the web app's Supabase login and the remote MCP OAuth/token path. Do not display real tokens or imply every MCP client has the same setup screen. Source: server/routers/oauth.py, server/mcp_server.py (McpTokenVerifier and _get_uid), client/src/pages/OAuthAuthorize.jsx.
4. **Return path:** show the filtered transaction result going back to the AI client, then the spending answer. Use a capture of a real authorized tool call if supplied; otherwise label the call diagram as an illustration.

Product reference: https://kharchai.in/mcp-setup. Repository: https://github.com/goyalharshit79/Kharch-AI. This outline was checked against the local source on 2026-11-11. Client-specific setup instructions must be verified against the current official client documentation before filming them.
