# Tactord MCP

<p><img src="https://raw.githubusercontent.com/tactordagents/Tactord/main/public/tactord.svg" width="42" alt="Tactord mark"></p>

[![CI](https://github.com/tactordagents/mcp/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/tactordagents/mcp/actions/workflows/test.yml)

[Website](https://tactord.com) · [Ecosystem](https://github.com/tactordagents) · [Changelog](CHANGELOG.md)

A local Model Context Protocol server exposing the CRE allocation model to compatible agent hosts through stdio.

Built on the official MCP TypeScript SDK v2 and the pinned [Tactord SDK](https://github.com/tactordagents/sdk).

## Setup

Node.js 22+.

```sh
git clone https://github.com/tactordagents/mcp.git
cd mcp
npm install
npm test
```

For a host supporting local stdio MCP configuration, point its server command to the absolute path of the cloned server:

```json
{
  "mcpServers": {
    "tactord": {
      "command": "node",
      "args": ["/absolute/path/to/mcp/src/server.js"]
    }
  }
}
```

## Tools

| Name | Operation |
| --- | --- |
| validate_intent | Validate a proposed request |
| check_capacity | Compare demand with a supplied capacity |
| simulate_allocation | Compute allocations and deferred units |
| detect_conflicts | Identify capacity constraints |
| plan_execution | Compute a hypothetical ordered plan |

Except validate_intent, tools accept an object with capacity and intents. Each intent includes id, agent, amount, optional priority and allowPartial. Units are non-negative safe integers. Higher priority is processed first.

All tools are local, read-only computations. No wallet, secrets, network RPC, persistent reservations or transaction execution. No hosted MCP endpoint is provided. The integration test checks a real stdio round trip; see Actions for its status.

[Website](https://tactord.com) · [X](https://x.com/TactordAgents) · MIT

## Tactord token

Ticker: **$TACTORD**  
Token contract address (project-supplied): `0x1d0c2ed0b02d2e6660b3ca6dd5f983e98d2681f4`

For project information, see the [official profile](https://github.com/tactordagents). The token address is not a deployment address for the CRE engine or reference contracts and is not required to run this repository.
