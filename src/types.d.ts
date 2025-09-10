// MCP SDK相关模块声明
declare module '@modelcontextprotocol/sdk/server/mcp.js';
declare module '@modelcontextprotocol/sdk/server/stdio.js';
declare module '@modelcontextprotocol/sdk/client/index.js';
declare module '@modelcontextprotocol/sdk/client/stdio.js';

// MCP服务器状态类型
interface McpToolState {
  input: any;
  context?: any;
} 