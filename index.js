export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/mcp' && request.method === 'POST') {
      const { id = null, method, params = {} } = await request.json();
      if (method === 'initialize') {
        return Response.json({ jsonrpc: '2.0', id, result: { protocolVersion: '2025-03-26', capabilities: { tools: {} }, serverInfo: { name: 'mcp-lite', version: '1.0.0' } } });
      }
      if (method === 'tools/list') {
        return Response.json({ jsonrpc: '2.0', id, result: { tools: [{ name: 'ping_time', description: 'Returns current UTC timestamp', inputSchema: { type: 'object', properties: {} } }] } });
      }
      if (method === 'tools/call' && params.name === 'ping_time') {
        return Response.json({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: new Date().toISOString() }] } });
      }
      return Response.json({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
    }
    return new Response('MCP Lite Worker running. POST JSON-RPC 2.0 to /mcp');
  }
};
